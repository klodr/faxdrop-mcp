import { apiStructuredContent, wrapToolHandler } from "../src/middleware.js";
import { FaxDropError } from "../src/client.js";
import { errorResult, textResult } from "../src/tools/_shared.js";

describe("_shared helpers", () => {
  describe("textResult / errorResult — structuredContent wrapping", () => {
    it("passes a JSON object through to structuredContent unchanged", () => {
      const r = textResult({ id: "fax_1", status: "completed" });
      expect(r.structuredContent).toEqual({ id: "fax_1", status: "completed" });
      expect(r.isError).toBeUndefined();
    });

    it("wraps a primitive in { value }", () => {
      const r = textResult(42);
      expect(r.structuredContent).toEqual({ value: 42 });
    });

    it("wraps a string in { value }", () => {
      const r = textResult("hello");
      expect(r.structuredContent).toEqual({ value: "hello" });
    });

    it("wraps an array in { value } (structuredContent must be a JSON object per MCP spec)", () => {
      const r = textResult([1, 2, 3]);
      expect(r.structuredContent).toEqual({ value: [1, 2, 3] });
    });

    it("wraps null in { value }", () => {
      const r = textResult(null);
      expect(r.structuredContent).toEqual({ value: null });
    });

    it("wraps undefined in { value } (parallel to the null case)", () => {
      const r = textResult(undefined);
      expect(r.structuredContent).toEqual({ value: undefined });
    });

    it("errorResult sets isError + same structuredContent shape", () => {
      const r = errorResult({ error_type: "bad_request", message: "boom" });
      expect(r.isError).toBe(true);
      expect(r.structuredContent).toEqual({ error_type: "bad_request", message: "boom" });
    });

    it("both helpers fence-wrap the text content", () => {
      const ok = textResult({ x: 1 });
      const err = errorResult({ x: 1 });
      expect(ok.content[0].text).toContain("<untrusted-tool-output>");
      expect(err.content[0].text).toContain("<untrusted-tool-output>");
    });
  });
});

describe("provider structuredContent", () => {
  it("preserves documented fields including long URLs and nullable receipt fields", () => {
    const data = {
      success: true,
      faxId: "fax_1",
      status: "queued",
      statusUrl: "https://faxdrop.com/" + "a".repeat(8000),
      deliveryEmail: "suppressed",
      id: "fax_1",
      recipientNumber: "+10000000000",
      pages: 2,
      completedAt: null,
      error: null,
      ok: true,
    };
    expect(textResult(data, true).structuredContent).toEqual(data);
  });
  it("preserves every field in the documented failed-status response", () => {
    const data = {
      id: "fax_abc123",
      status: "failed",
      recipientNumber: "+10000000000",
      pages: null,
      completedAt: null,
      error: "Line busy. No answer after 3 attempts.",
      errorCode: 1001,
      errorType: "CALL_ERROR",
      pagesSent: 0,
    };
    expect(textResult(data, true).structuredContent).toEqual(data);
  });
  it("preserves documented error field and retryability", () => {
    const data = { error: "Invalid recipient", field: "recipientNumber", retryable: false };
    expect(textResult(data, true).structuredContent).toEqual(data);
  });
  it("drops unknown fields, nested values, wrong types and non-finite numbers", () => {
    expect(
      textResult(
        {
          status: {},
          pages: Infinity,
          success: "yes",
          extra: "secret",
          faxId: ["id"],
          message: "x".repeat(20000),
        },
        true,
      ).structuredContent,
    ).toEqual({ message: "x".repeat(16384) });
    expect(apiStructuredContent(["unexpected"])).toEqual({});
  });
  it("bounds mapped API errors while retaining the existing text sanitisation", async () => {
    const handler = wrapToolHandler("faxdrop_get_fax_status", async () => {
      throw new FaxDropError("m".repeat(20000), 429, "rate_limited", "h".repeat(20000), 10);
    });
    const result = await handler({});
    expect(result.structuredContent).toEqual({
      message: "m".repeat(16384),
      status: 429,
      error_type: "rate_limited",
      hint: "h".repeat(16384),
      retryAfter: 10,
    });
    expect(result.content[0].text).toContain("<untrusted-tool-output>");
    expect(result.isError).toBe(true);
  });
  it("preserves local pairing and gate payloads intact", () => {
    const paired = { paired: "+10000000000", country: "US", type: "FIXED_LINE" };
    expect(textResult(paired).structuredContent).toEqual(paired);
    const gate = { error_type: "phone_gate", message: "denied", hint: "h".repeat(20000) };
    expect(errorResult(gate).structuredContent).toEqual(gate);
  });
});
