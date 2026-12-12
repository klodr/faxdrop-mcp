import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { ElicitRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import {
  mkdtempSync,
  realpathSync,
  writeFileSync,
  readFileSync,
  existsSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FaxDropClient, FaxDropError } from "../src/client.js";
import { apiStructuredContent } from "../src/middleware.js";
import { textResult } from "../src/tools/_shared.js";
import { registerFaxTools } from "../src/tools/fax.js";
import * as sendHistory from "../src/send-history.js";
import { _resetOutboxCache } from "../src/file-jail.js";

vi.mock("../src/send-history.js", async (original) => ({
  ...(await original<typeof import("../src/send-history.js")>()),
}));

vi.mock("../src/phone-gate.js", async (original) => ({
  ...(await original<typeof import("../src/phone-gate.js")>()),
  validateAll: (input: string) => ({ ok: true, e164: input, country: "US", type: "VOIP" }),
  validateTypeAndCountry: (input: string) => ({
    ok: true,
    e164: input,
    country: "US",
    type: "VOIP",
  }),
}));

describe("human elicitation and duplicate dispatch", () => {
  let directory: string;
  let server: McpServer;
  let client: Client;
  let api: FaxDropClient;
  let requests: string[];
  let args: Record<string, unknown>;
  beforeEach(() => {
    directory = realpathSync(mkdtempSync(join(tmpdir(), "fax-confirm-")));
    vi.stubEnv("FAXDROP_MCP_STATE_DIR", directory);
    vi.stubEnv("FAXDROP_MCP_WORK_DIR", directory);
    vi.stubEnv("FAXDROP_MCP_NUMBER_GATE", "pairing");
    _resetOutboxCache();
    writeFileSync(join(directory, "document.pdf"), "%PDF-1.4 test");
    args = {
      recipientNumber: "+10000000000",
      filePath: join(directory, "document.pdf"),
      senderName: "Test",
      senderEmail: "test@users.noreply.github.com",
    };
    api = new FaxDropClient({ apiKey: "test" });
    vi.spyOn(api, "sendFax").mockResolvedValue({ faxId: "test", status: "queued" });
    requests = [];
  });
  afterEach(async () => {
    await client?.close();
    await server?.close();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    _resetOutboxCache();
    rmSync(directory, { recursive: true, force: true });
  });
  async function connect(action = "accept", checked: unknown = true, supported = true) {
    server = new McpServer({ name: "test", version: "1" });
    registerFaxTools(server, api);
    client = new Client(
      { name: "test", version: "1" },
      { capabilities: supported ? { elicitation: { form: {} } } : {} },
    );
    if (supported)
      client.setRequestHandler(ElicitRequestSchema, (request) => {
        requests.push(request.params.message);
        return { action, content: { confirmed: checked } };
      });
    const [a, b] = InMemoryTransport.createLinkedPair();
    await Promise.all([server.connect(a), client.connect(b)]);
  }
  it.each([
    ["decline", true],
    ["cancel", true],
    ["accept", false],
    ["accept", "true"],
  ])("refuses pairing for %s/%s", async (action, checked) => {
    await connect(action as string, checked);
    const result = await client.callTool({
      name: "faxdrop_pair_number",
      arguments: { recipientNumber: "+10000000000" },
    });
    expect(result.isError).toBe(true);
    expect(existsSync(join(directory, "paired.json"))).toBe(false);
  });
  it("keeps the API rejection when releasing the reservation fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(api, "sendFax").mockImplementation(() => {
      writeFileSync(join(directory, "send-history.json"), "corrupt");
      return Promise.reject(new FaxDropError("No credits", 402, "payment_required"));
    });
    await connect();
    const result = await client.callTool({ name: "faxdrop_send_fax", arguments: args });
    expect(result.structuredContent).toMatchObject({ error_type: "payment_required" });
  });

  it("fails closed without support and gives manual pairing instructions", async () => {
    await connect("accept", true, false);
    const result = await client.callTool({
      name: "faxdrop_pair_number",
      arguments: { recipientNumber: "+10000000000" },
    });
    expect(result.isError).toBe(true);
    expect(JSON.stringify(result)).toContain("by hand");
    expect(existsSync(join(directory, "paired.json"))).toBe(false);
  });
  it("pairs only after acceptance, shows metadata, and skips already paired numbers", async () => {
    await connect();
    const call = () =>
      client.callTool({
        name: "faxdrop_pair_number",
        arguments: { recipientNumber: "+10000000000" },
      });
    expect((await call()).isError).toBeFalsy();
    expect((await call()).isError).toBeFalsy();
    expect(requests).toHaveLength(1);
    expect(requests[0]).toContain("+10000000000");
    expect(requests[0]).toContain("US; type: VOIP");
    expect(JSON.parse(readFileSync(join(directory, "paired.json"), "utf8"))).toEqual([
      "+10000000000",
    ]);
    expect(
      (await client.listTools()).tools.find((t) => t.name === "faxdrop_pair_number")?.annotations
        ?.destructiveHint,
    ).toBe(true);
  });
  it.each(["decline", "cancel", "error", "timeout", "unsupported"])(
    "blocks duplicate when confirmation is %s",
    async (mode) => {
      await connect(mode === "cancel" ? "cancel" : "decline", true, mode !== "unsupported");
      const call = () => client.callTool({ name: "faxdrop_send_fax", arguments: args });
      expect((await call()).isError).toBeFalsy();
      const before = readFileSync(join(directory, "send-history.json"), "utf8");
      if (mode === "error" || mode === "timeout")
        vi.spyOn(server.server, "elicitInput").mockRejectedValue(new Error(mode));
      expect((await call()).isError).toBe(true);
      expect(api.sendFax).toHaveBeenCalledTimes(1);
      expect(readFileSync(join(directory, "send-history.json"), "utf8")).toBe(before);
    },
  );
  it("reserves concurrent sends before the API resolves", async () => {
    await connect("decline");
    let complete!: (value: unknown) => void;
    vi.mocked(api.sendFax).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          complete = resolve;
        }),
    );
    const first = client.callTool({ name: "faxdrop_send_fax", arguments: args });
    await vi.waitFor(() => expect(api.sendFax).toHaveBeenCalledTimes(1));
    const second = await client.callTool({ name: "faxdrop_send_fax", arguments: args });
    expect(second.isError).toBe(true);
    complete({ faxId: "first" });
    await first;
    expect(api.sendFax).toHaveBeenCalledTimes(1);
    expect(requests[0]).toContain("document.pdf to +10000000000");
    expect(requests[0]).toContain("0 minutes ago");
  });
  it.each(["error", "timeout"])("does not pair when elicitation fails: %s", async (reason) => {
    await connect();
    vi.spyOn(server.server, "elicitInput").mockRejectedValue(new Error(reason));
    const result = await client.callTool({
      name: "faxdrop_pair_number",
      arguments: { recipientNumber: "+10000000000" },
    });
    expect(result.isError).toBe(true);
    expect(existsSync(join(directory, "paired.json"))).toBe(false);
  });
  it("refuses corrupt history without acceptance, then explicitly backs it up on acceptance", async () => {
    await connect("decline");
    const path = join(directory, "send-history.json");
    writeFileSync(path, "broken");
    expect((await client.callTool({ name: "faxdrop_send_fax", arguments: args })).isError).toBe(
      true,
    );
    expect(api.sendFax).not.toHaveBeenCalled();
    expect(readFileSync(path, "utf8")).toBe("broken");
    expect(requests[0]).toContain("Cannot verify");
    client.setRequestHandler(ElicitRequestSchema, () => ({
      action: "accept",
      content: { confirmed: true },
    }));
    expect(
      (await client.callTool({ name: "faxdrop_send_fax", arguments: args })).isError,
    ).toBeFalsy();
    expect(api.sendFax).toHaveBeenCalledOnce();
  });

  it("fails closed when the history directory cannot be created", async () => {
    const stateFile = join(directory, "not-a-directory");
    writeFileSync(stateFile, "occupied");
    vi.stubEnv("FAXDROP_MCP_STATE_DIR", stateFile);
    await connect();
    const result = await client.callTool({ name: "faxdrop_send_fax", arguments: args });
    expect(result.isError).toBe(true);
    expect(result.structuredContent).toMatchObject({ error_type: "send_history_unavailable" });
    expect(api.sendFax).not.toHaveBeenCalled();
    expect(requests).toEqual([]);
    expect(readFileSync(stateFile, "utf8")).toBe("occupied");
  });

  it("fails closed if a confirmed reservation still returns a refusal", async () => {
    const reserve = vi.spyOn(sendHistory, "reserveSend").mockReturnValue({
      reason: "Reservation refused",
    });
    await connect();
    const result = await client.callTool({ name: "faxdrop_send_fax", arguments: args });
    expect(result.isError).toBe(true);
    expect(result.structuredContent).toMatchObject({
      error_type: "duplicate_send",
      message: "Reservation refused",
    });
    expect(reserve).toHaveBeenNthCalledWith(
      2,
      Buffer.from("%PDF-1.4 test"),
      "+10000000000",
      expect.any(Number),
      true,
    );
    expect(requests).toHaveLength(1);
    expect(api.sendFax).not.toHaveBeenCalled();
  });

  it("allows an explicitly confirmed resend", async () => {
    await connect();
    for (let i = 0; i < 2; i++)
      expect(
        (await client.callTool({ name: "faxdrop_send_fax", arguments: args })).isError,
      ).toBeFalsy();
    expect(requests).toHaveLength(1);
    expect(api.sendFax).toHaveBeenCalledTimes(2);
  });
  it.each([400, 429, 500, 200])(
    "only drops reservations on definite 4xx rejection (%s)",
    async (status) => {
      await connect("decline");
      vi.mocked(api.sendFax).mockRejectedValueOnce(new FaxDropError("failed", status));
      await client.callTool({ name: "faxdrop_send_fax", arguments: args });
      await client.callTool({ name: "faxdrop_send_fax", arguments: args });
      expect(api.sendFax).toHaveBeenCalledTimes(status >= 400 && status < 500 ? 2 : 1);
    },
  );
});

it("sanitises provider free text without fencing structured values or changing local payloads", () => {
  const payload = {
    message: "hello\u0000\u202eworld",
    hint: "do\u200b this",
    error: "bad\u007f",
    status: "queued",
    faxId: "id",
  };
  expect(apiStructuredContent(payload)).toEqual({
    message: "helloworld",
    hint: "do this",
    error: "bad",
    status: "queued",
    faxId: "id",
  });
  expect(textResult(payload).structuredContent).toEqual(payload);
});
