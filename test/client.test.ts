import { FaxDropClient, FaxDropError } from "../src/client.js";

const ORIGINAL_FETCH = global.fetch;

afterEach(() => {
  global.fetch = ORIGINAL_FETCH;
});

function mockFetch(response: {
  ok: boolean;
  status: number;
  statusText?: string;
  body: unknown;
  headers?: Record<string, string>;
}) {
  global.fetch = vi.fn(async () => ({
    ok: response.ok,
    status: response.status,
    statusText: response.statusText ?? (response.ok ? "OK" : "Error"),
    body: new Response(
      typeof response.body === "string" ? response.body : JSON.stringify(response.body),
    ).body,
    headers: { get: (k: string) => response.headers?.[k.toLowerCase()] ?? null },
  })) as unknown as typeof fetch;
}

const FAKE_PDF_BYTES = Buffer.from("%PDF-1.4\n%fake\n");

function pdfArgs(overrides: Record<string, unknown> = {}) {
  return {
    fileBytes: FAKE_PDF_BYTES,
    filename: "doc.pdf",
    mimeType: "application/pdf",
    recipientNumber: "+12125551234",
    senderName: "X",
    senderEmail: "x@y.com",
    ...overrides,
  };
}

describe("FaxDropClient", () => {
  it("constructs with an API key", () => {
    const client = new FaxDropClient({ apiKey: "fd_live_test" });
    expect(client).toBeInstanceOf(FaxDropClient);
  });

  it("getFaxStatus parses JSON and uses X-API-Key header", async () => {
    let capturedInit: RequestInit | undefined;
    let capturedUrl: string | undefined;
    global.fetch = (async (url: URL | string, init?: RequestInit) => {
      capturedUrl = url.toString();
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(JSON.stringify({ id: "fax_abc", status: "completed" })).body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "fd_live_secret" });
    const result = await client.getFaxStatus("fax_abc");
    expect(result).toEqual({ id: "fax_abc", status: "completed" });
    expect(capturedUrl).toContain("/api/v1/fax/fax_abc");
    expect(capturedInit?.method).toBe("GET");
    const headers = capturedInit?.headers as Record<string, string>;
    expect(headers["X-API-Key"]).toBe("fd_live_secret");
    expect(headers.Accept).toBe("application/json");
  });

  it("getFaxStatus URL-encodes faxId", async () => {
    let capturedUrl: string | undefined;
    global.fetch = (async (url: URL | string) => {
      capturedUrl = url.toString();
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response("{}").body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.getFaxStatus("fax/with/slash");
    expect(capturedUrl).toContain("/api/v1/fax/fax%2Fwith%2Fslash");
  });

  it("sendFax POSTs multipart with required fields (bytes from caller)", async () => {
    let capturedInit: RequestInit | undefined;
    let capturedUrl: string | undefined;
    global.fetch = (async (url: URL | string, init?: RequestInit) => {
      capturedUrl = url.toString();
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(JSON.stringify({ success: true, faxId: "fax_xyz", status: "queued" }))
          .body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "fd_live_xxx" });
    const result = await client.sendFax(
      pdfArgs({
        senderName: "Claude Test",
        senderEmail: "test@example.com",
        coverNote: "Hello",
        includeCover: true,
      }),
    );

    expect(result).toEqual({ success: true, faxId: "fax_xyz", status: "queued" });
    expect(capturedUrl).toContain("/api/send-fax");
    expect(capturedInit?.method).toBe("POST");
    expect(capturedInit?.body).toBeInstanceOf(FormData);

    const fd = capturedInit?.body as FormData;
    expect(fd.get("recipientNumber")).toBe("+12125551234");
    expect(fd.get("senderName")).toBe("Claude Test");
    expect(fd.get("senderEmail")).toBe("test@example.com");
    expect(fd.get("coverNote")).toBe("Hello");
    expect(fd.get("includeCover")).toBe("true");
    expect(fd.get("file")).toBeInstanceOf(Blob);

    const headers = capturedInit?.headers as Record<string, string>;
    expect(headers["X-API-Key"]).toBe("fd_live_xxx");
    // Important: no Content-Type override — fetch sets multipart boundary itself
    expect(headers["Content-Type"]).toBeUndefined();
  });

  it("sendFax forwards every optional cover-page field when set", async () => {
    let capturedInit: RequestInit | undefined;
    global.fetch = (async (_url: URL | string, init?: RequestInit) => {
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(JSON.stringify({ success: true, faxId: "fax_full" })).body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.sendFax(
      pdfArgs({
        recipientName: "Dr. Smith",
        subject: "Lab results",
        senderCompany: "Acme Co",
        senderPhone: "+12125550000",
      }),
    );
    const fd = capturedInit?.body as FormData;
    expect(fd.get("recipientName")).toBe("Dr. Smith");
    expect(fd.get("subject")).toBe("Lab results");
    expect(fd.get("senderCompany")).toBe("Acme Co");
    expect(fd.get("senderPhone")).toBe("+12125550000");
  });

  it("sendFax forwards sendEmail=false to suppress the delivery email", async () => {
    let capturedInit: RequestInit | undefined;
    global.fetch = (async (_url: URL | string, init?: RequestInit) => {
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(
          JSON.stringify({ success: true, faxId: "fax_q", deliveryEmail: "suppressed" }),
        ).body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.sendFax(pdfArgs({ sendEmail: false }));
    const fd = capturedInit?.body as FormData;
    expect(fd.get("sendEmail")).toBe("false");
  });

  it("sendFax forwards sendEmail=true when explicitly opted in", async () => {
    let capturedInit: RequestInit | undefined;
    global.fetch = (async (_url: URL | string, init?: RequestInit) => {
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(
          JSON.stringify({ success: true, faxId: "fax_e", deliveryEmail: "enabled" }),
        ).body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.sendFax(pdfArgs({ sendEmail: true }));
    const fd = capturedInit?.body as FormData;
    expect(fd.get("sendEmail")).toBe("true");
  });

  it("sendFax omits sendEmail from the form when not supplied", async () => {
    let capturedInit: RequestInit | undefined;
    global.fetch = (async (_url: URL | string, init?: RequestInit) => {
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(JSON.stringify({ success: true, faxId: "fax_n" })).body,
        headers: { get: () => null },
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.sendFax(pdfArgs());
    const fd = capturedInit?.body as FormData;
    expect(fd.get("sendEmail")).toBeNull();
  });

  it("throws FaxDropError with parsed error body on non-2xx", async () => {
    mockFetch({
      ok: false,
      status: 402,
      statusText: "Payment Required",
      body: { error: "No credits", error_type: "payment_required", hint: "Buy more" },
    });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      expect(err).toBeInstanceOf(FaxDropError);
      const e = err as FaxDropError;
      expect(e.status).toBe(402);
      expect(e.message).toBe("No credits");
      expect(e.errorType).toBe("payment_required");
      expect(e.hint).toBe("Buy more");
    }
  });

  it("falls back to Retry-After header when retry_after is missing", async () => {
    mockFetch({
      ok: false,
      status: 429,
      statusText: "Too Many Requests",
      body: { error: "Slow down", error_type: "rate_limited" },
      headers: { "retry-after": "42" },
    });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      expect((err as FaxDropError).retryAfter).toBe(42);
    }
  });

  it("uses retry_after from body when present (preferred over header)", async () => {
    mockFetch({
      ok: false,
      status: 429,
      statusText: "Too Many Requests",
      body: { error: "Slow down", error_type: "rate_limited", retry_after: 17 },
      headers: { "retry-after": "999" },
    });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      expect((err as FaxDropError).retryAfter).toBe(17);
    }
  });

  it("on a non-2xx with no body, falls back to a generic error message + undefined retry", async () => {
    mockFetch({ ok: false, status: 500, statusText: "Internal Server Error", body: "" });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      const e = err as FaxDropError;
      expect(e.status).toBe(500);
      expect(e.message).toContain("FaxDrop API GET /api/v1/fax/fax_abc failed: 500");
      expect(e.errorType).toBeUndefined();
      expect(e.hint).toBeUndefined();
      expect(e.retryAfter).toBeUndefined();
    }
  });

  it("on a non-2xx with empty {} body, fallbacks fire on every optional field", async () => {
    mockFetch({ ok: false, status: 503, body: {} });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      const e = err as FaxDropError;
      expect(e.status).toBe(503);
      expect(e.errorType).toBeUndefined();
      expect(e.hint).toBeUndefined();
      expect(e.retryAfter).toBeUndefined();
    }
  });

  it("returns { ok: true } when the response body is empty (e.g. 200 with no payload)", async () => {
    global.fetch = (async () => ({
      ok: true,
      status: 200,
      statusText: "OK",
      body: new Response("").body,
      headers: { get: () => null },
    })) as unknown as typeof fetch;
    const client = new FaxDropClient({ apiKey: "k" });
    const result = await client.getFaxStatus("fax_abc");
    expect(result).toEqual({ ok: true });
  });
});

describe('FaxDropClient — redirect: "manual" SSRF gate', () => {
  it('passes redirect: "manual" to fetch (fail-closed against redirect chains)', async () => {
    let capturedInit: RequestInit | undefined;
    global.fetch = (async (_url: URL | string, init?: RequestInit) => {
      capturedInit = init;
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        body: new Response(JSON.stringify({ id: "fax_abc", status: "queued" })).body,
        headers: new Headers(),
      };
    }) as unknown as typeof fetch;

    const client = new FaxDropClient({ apiKey: "k" });
    await client.getFaxStatus("fax_abc");

    expect(capturedInit?.redirect).toBe("manual");
  });

  it("throws unexpected_redirect on a 30x response (does not leak X-API-Key)", async () => {
    mockFetch({
      ok: false,
      status: 302,
      statusText: "Found",
      body: "",
    });
    const SECRET_KEY = "fd_live_secret_NEVERLEAK_12345"; // gitleaks:allow — fake key: the test checks it does not leak on redirect
    const client = new FaxDropClient({ apiKey: SECRET_KEY });
    let caught: FaxDropError | undefined;
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError on 30x");
    } catch (err) {
      caught = err as FaxDropError;
    }
    expect(caught?.status).toBe(302);
    expect(caught?.errorType).toBe("unexpected_redirect");
    // Pin the contract: neither toString() nor toJSON() (the two paths a
    // host or an LLM-facing channel uses to surface the error) carry the
    // API key. The whole point of failing closed on a 30x is to NOT
    // re-emit the credential downstream.
    expect(caught?.toString()).not.toContain(SECRET_KEY);
    expect(JSON.stringify(caught?.toJSON())).not.toContain(SECRET_KEY);
    expect(caught?.message).not.toContain(SECRET_KEY);
  });
});

describe("FaxDropClient — non-JSON response handling", () => {
  it("discards a non-JSON response body and throws invalid_response (HTML pages, proxy interception)", async () => {
    mockFetch({
      ok: false,
      status: 502,
      statusText: "Bad Gateway",
      body: "<html><body>Bad gateway</body></html>",
    });
    const client = new FaxDropClient({ apiKey: "k" });
    try {
      await client.getFaxStatus("fax_abc");
      fail("Expected FaxDropError");
    } catch (err) {
      expect(err).toBeInstanceOf(FaxDropError);
      const e = err as FaxDropError;
      expect(e.status).toBe(502);
      expect(e.errorType).toBe("invalid_response");
      // The raw HTML must NOT leak through — discarding for safety.
      expect(JSON.stringify(e)).not.toContain("Bad gateway");
      expect(JSON.stringify(e)).not.toContain("<html>");
    }
  });

  it("also discards a non-JSON 200 response (proxy hijack / wrong content-type)", async () => {
    mockFetch({
      ok: true,
      status: 200,
      body: "some upstream HTML page",
    });
    const client = new FaxDropClient({ apiKey: "k" });
    await expect(client.getFaxStatus("fax_abc")).rejects.toMatchObject({
      status: 200,
      errorType: "invalid_response",
    });
  });
});

describe("FaxDropError", () => {
  it("captures status, type, hint, retry-after", () => {
    const err = new FaxDropError("boom", 429, "rate_limited", "Wait", 30, { meta: 1 });
    expect(err.message).toBe("boom");
    expect(err.status).toBe(429);
    expect(err.errorType).toBe("rate_limited");
    expect(err.hint).toBe("Wait");
    expect(err.retryAfter).toBe(30);
    expect(err.body).toEqual({ meta: 1 });
    expect(err.name).toBe("FaxDropError");
  });

  it("toString does not leak the response body", () => {
    const err = new FaxDropError("boom", 500, "internal_error", undefined, undefined, {
      sensitive: "leak-me",
    });
    const str = err.toString();
    expect(str).toContain("FaxDropError");
    expect(str).toContain("boom");
    expect(str).toContain("500");
    expect(str).not.toContain("leak-me");
    expect(str).not.toContain("sensitive");
  });

  it("toJSON does not leak the response body", () => {
    const err = new FaxDropError("boom", 500, "internal_error", undefined, undefined, {
      sensitive: "leak-me",
    });
    const json = err.toJSON() as Record<string, unknown>;
    expect(json).toMatchObject({ name: "FaxDropError", message: "boom", status: 500 });
    expect(JSON.stringify(json)).not.toContain("leak-me");
  });
});

describe("FaxDropClient response size limit", () => {
  it("rejects an oversized Content-Length before reading and cancels the body", async () => {
    const cancel = vi.fn();
    const body = new ReadableStream({ cancel });
    global.fetch = vi.fn(
      async () =>
        new Response(body, {
          headers: { "content-length": String(1024 * 1024 + 1) },
        }),
    ) as typeof fetch;
    await expect(new FaxDropClient({ apiKey: "k" }).getFaxStatus("fax_1")).rejects.toMatchObject({
      name: "FaxDropError",
      message: "FaxDrop API response exceeds 1 MiB",
    });
    expect(cancel).toHaveBeenCalled();
  });
  it.each([undefined, "1"])(
    "caps chunked bodies regardless of Content-Length %s",
    async (length) => {
      const cancel = vi.fn();
      let sent = 0;
      const body = new ReadableStream({
        pull(controller) {
          controller.enqueue(new Uint8Array(512 * 1024));
          sent++;
        },
        cancel,
      });
      global.fetch = vi.fn(
        async () =>
          new Response(body, {
            status: 500,
            headers: length ? { "content-length": length } : {},
          }),
      ) as typeof fetch;
      await expect(new FaxDropClient({ apiKey: "k" }).getFaxStatus("fax_1")).rejects.toMatchObject({
        status: 500,
        errorType: "invalid_response",
        message: "FaxDrop API response exceeds 1 MiB",
      });
      expect(cancel).toHaveBeenCalled();
      expect(sent).toBeLessThanOrEqual(4);
    },
  );
  it("accepts a JSON body that starts with a byte order mark", async () => {
    global.fetch = vi.fn(async () => new Response('\ufeff{"id":"fax_1"}')) as typeof fetch;
    await expect(new FaxDropClient({ apiKey: "k" }).getFaxStatus("fax_1")).resolves.toEqual({
      id: "fax_1",
    });
  });

  it("accepts exactly 1 MiB and decodes UTF-8 across chunks", async () => {
    const json = JSON.stringify({ message: "é" + "a".repeat(1024 * 1024 - 16) });
    const bytes = new TextEncoder().encode(json);
    expect(bytes.byteLength).toBe(1024 * 1024);
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(bytes.slice(0, 13));
        controller.enqueue(bytes.slice(13));
        controller.close();
      },
    });
    global.fetch = vi.fn(async () => new Response(body)) as typeof fetch;
    await expect(new FaxDropClient({ apiKey: "k" }).getFaxStatus("fax_1")).resolves.toEqual(
      JSON.parse(json),
    );
  });
  it("keeps the timeout active while reading the body", async () => {
    vi.useFakeTimers();
    const timeout = vi.spyOn(AbortSignal, "timeout").mockImplementation((ms) => {
      const controller = new AbortController();
      setTimeout(() => controller.abort(new DOMException("Timed out", "TimeoutError")), ms);
      return controller.signal;
    });
    global.fetch = vi.fn(
      async (_url, init) =>
        new Response(
          new ReadableStream({
            start(controller) {
              init?.signal?.addEventListener("abort", () => controller.error(init.signal?.reason));
            },
          }),
        ),
    ) as typeof fetch;
    try {
      const pending = new FaxDropClient({ apiKey: "k" }).getFaxStatus("fax_1");
      const assertion = expect(pending).rejects.toMatchObject({ name: "TimeoutError" });
      await vi.advanceTimersByTimeAsync(60_000);
      await assertion;
      expect(timeout).toHaveBeenCalledWith(60_000);
    } finally {
      timeout.mockRestore();
      vi.useRealTimers();
    }
  });
});

// HTTP is mocked; DNS must also stay deterministic and offline.
vi.mock("node:dns/promises", () => ({
  lookup: vi.fn(async () => [{ address: "1.1.1.1", family: 4 }]),
}));
