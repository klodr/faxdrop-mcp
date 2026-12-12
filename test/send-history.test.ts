import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { duplicateWindowMs, reserveSend } from "../src/send-history.js";

describe("persistent send reservations", () => {
  let directory: string;
  const bytes = Buffer.from("%PDF-private document");
  const number = "+10000000000";
  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), "fax-history-"));
    vi.stubEnv("FAXDROP_MCP_STATE_DIR", directory);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    rmSync(directory, { recursive: true, force: true });
  });

  it("reserves before a peer can send, persists only hashes, numbers and timestamps", () => {
    expect(reserveSend(bytes, number, 60_000)).toHaveProperty("release");
    expect(reserveSend(bytes, number, 60_000)).toHaveProperty("reason");
    expect(reserveSend(bytes, "+10000000001", 60_000)).toHaveProperty("release");
    const path = join(directory, "send-history.json");
    const entries = JSON.parse(readFileSync(path, "utf8"));
    expect(Object.keys(entries[0]).sort()).toEqual(["hash", "recipientNumber", "timestamp"]);
    expect(entries[0].hash).toMatch(/^[a-f0-9]{64}$/);
    expect(statSync(path).mode & 0o777).toBe(0o600);
  });
  it("releases only the rejected reservation", () => {
    const first = reserveSend(bytes, number, 60_000);
    reserveSend(bytes, number, 60_000, true);
    if ("release" in first) first.release();
    expect(reserveSend(bytes, number, 60_000)).toHaveProperty("reason");
  });
  it("prunes expired entries and disables without creating a history", () => {
    vi.spyOn(Date, "now").mockReturnValue(100_000);
    reserveSend(bytes, number, 1000);
    vi.mocked(Date.now).mockReturnValue(102_000);
    expect(reserveSend(bytes, number, 1000)).toHaveProperty("release");
    expect(JSON.parse(readFileSync(join(directory, "send-history.json"), "utf8"))).toHaveLength(1);
    rmSync(join(directory, "send-history.json"));
    reserveSend(bytes, number, 0);
    expect(readdirSync(directory)).toEqual([]);
  });
  it("distinguishes confirmed reservations made in the same millisecond", () => {
    vi.spyOn(Date, "now").mockReturnValue(100_000);
    const first = reserveSend(bytes, number, 60_000);
    const second = reserveSend(bytes, number, 60_000, true);
    const path = join(directory, "send-history.json");
    expect(JSON.parse(readFileSync(path, "utf8"))).toMatchObject([
      { recipientNumber: number, timestamp: 100_000 },
      { recipientNumber: number, timestamp: 100_001 },
    ]);
    if (!("release" in first) || !("release" in second))
      throw new Error("Expected both reservations to succeed");
    second.release();
    expect(JSON.parse(readFileSync(path, "utf8"))).toMatchObject([
      { recipientNumber: number, timestamp: 100_000 },
    ]);
    first.release();
    expect(JSON.parse(readFileSync(path, "utf8"))).toEqual([]);
  });

  it("returns a callable no-op release when duplicate protection is disabled", () => {
    const reservation = reserveSend(bytes, number, 0);
    expect(reservation).toHaveProperty("release");
    if (!("release" in reservation)) throw new Error("Expected a disabled reservation");
    reservation.release();
    expect(readdirSync(directory)).toEqual([]);
  });

  it.each(["[null]", "[false]", "[42]", '["entry"]'])(
    "refuses non-object history entries without modifying the history: %s",
    (raw) => {
      const path = join(directory, "send-history.json");
      writeFileSync(path, raw);
      expect(reserveSend(bytes, number, 60_000)).toHaveProperty("reason");
      expect(readFileSync(path, "utf8")).toBe(raw);
      expect(readdirSync(directory)).toEqual(["send-history.json"]);
    },
  );

  it.each(["not json", "{}", '[{"hash":"bad"}]'])(
    "preserves corrupt history until confirmation: %s",
    (raw) => {
      const path = join(directory, "send-history.json");
      writeFileSync(path, raw);
      expect(reserveSend(bytes, number, 60_000)).toHaveProperty("reason");
      expect(readFileSync(path, "utf8")).toBe(raw);
      expect(reserveSend(bytes, number, 60_000, true)).toHaveProperty("release");
      const backup = readdirSync(directory).find((name) => name.endsWith(".backup"))!;
      expect(readFileSync(join(directory, backup), "utf8")).toBe(raw);
    },
  );
  it.each(["", "oops", "-1", "Infinity", "1e100"])("warns and defaults for %s", (raw) => {
    vi.stubEnv("FAXDROP_MCP_DUPLICATE_WINDOW_MINUTES", raw);
    const warning = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(duplicateWindowMs()).toBe(3_600_000);
    expect(warning).toHaveBeenCalled();
  });
  it.each([
    ["0", 0],
    ["2", 120_000],
  ])("accepts window %s", (raw, expected) => {
    vi.stubEnv("FAXDROP_MCP_DUPLICATE_WINDOW_MINUTES", raw);
    expect(duplicateWindowMs()).toBe(expected);
  });
});
