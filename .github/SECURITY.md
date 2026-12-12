# Security Policy

## Security model — what you can and cannot expect

This section documents the project's **security requirements**: guarantees
the maintainer commits to, and limits that callers must account for.

### What this MCP provides

- **Authenticated transport**: every FaxDrop API call goes over HTTPS with
  the user-supplied `X-API-Key`. No fallback to HTTP, no key in URL params.
- **Input validation**: all tool inputs are validated by Zod schemas before
  reaching `FaxDropClient`. The fax recipient number must match E.164
  (`/^\+[1-9]\d{6,14}$/`); the `faxId` is URL-encoded; the upload `filePath`
  must be absolute and the file must have an allowed extension (PDF, DOCX,
  JPEG, PNG) and be ≤10 MB — all enforced before any network call.
- **No secret leakage**: `FaxDropError.toString()` and `toJSON()` never
  include the raw API response body. The audit log redacts `apiKey`,
  `authorization`, `password`, `token`, `secret`, `x-api-key` at any depth
  (see `redactSensitive` in `src/middleware.ts`, covered by property-based
  tests in `test/fuzz.test.ts`).
- **Supply-chain integrity**: every release artifact is signed with Sigstore
  (`*.sigstore`) and ships an SLSA in-toto attestation (`*.intoto.jsonl`).
  npm publishes carry [provenance](https://docs.npmjs.com/generating-provenance-statements).
  All GitHub Actions in `.github/workflows/` are pinned by full commit SHA.
- **Least-privilege CI**: the release workflow is split into a read-only
  build job and a publish job (release-only) that holds `NPM_TOKEN`.
- **Defense against runaway agents**: dry-run mode (`FAXDROP_MCP_DRY_RUN=true`)
  exercises a write tool without actually sending a fax. FaxDrop itself
  enforces per-API-key rate limits (per-minute / per-hour / per-day) and
  returns `429` with `retry_after` on excess; the MCP surfaces this to
  the caller as `error_type: "rate_limited"`. See
  [FaxDrop's API docs](https://www.faxdrop.com/for-developers) for the
  current numbers.
- **Optional audit trail**: `FAXDROP_MCP_AUDIT_LOG=/abs/path/audit.log`
  writes an append-only JSON Lines record (file mode `0o600`, sensitive
  fields redacted) of every write call. A redacted `intent` entry must be
  appended before a write handler runs; rejection or write failure blocks
  the operation with a tool error. The outcome entry after the call is
  best-effort because the operation has already run. Dry-run skips the
  handler. Paths under POSIX system roots
  (`/etc`, `/usr`, `/bin`, `/sbin`, `/sys`, `/proc`, `/boot`, `/dev`)
  are rejected with a clear error — those locations should never receive
  an MCP audit log, even if the launching process happens to have write
  permission. Use a path under `$HOME` or another writable user-owned
  directory.
- **HTTPS-only API base URL**: `FAXDROP_API_BASE_URL` is validated at
  server startup. Non-HTTPS schemes (http, file, data, ftp, …) and any
  host in the loopback / RFC 1918 / link-local / cloud-metadata / IPv6
  ULA / `.localhost` namespace are rejected — fail-fast at startup
  rather than silently routing the bearer API key + every fax payload
  to a cleartext or attacker-controlled endpoint.
- **SSRF guard before every request**: `assertSafeUrl` re-resolves the API
  host before each fetch and refuses any address that is not public
  (loopback, RFC 1918, link-local, CGNAT, IPv6 ULA, …), which closes
  redirect-into-private-host paths and mitigates DNS rebinding (a short
  window remains between this lookup and the connection). Its only exception
  is `MCP_TRUSTED_CIDRS` (unset by default), for a local proxy that answers
  DNS with its own addresses: validated at startup, at most 131,072
  addresses in all, never loopback, link-local, `0.0.0.0/8` or an IPv6 range
  carrying an IPv4. The FaxDrop host allowlist still applies.
- **POSIX-only platform**: faxdrop-mcp requires `fs.constants.O_NOFOLLOW`
  (the symlink TOCTOU barrier between `realpath` and `open`). Windows
  does not expose `O_NOFOLLOW`, so the server refuses to start on
  Windows with a clear error. Use WSL or another POSIX environment.
- **Fail closed**: 60 s `AbortSignal.timeout` on every fetch; missing
  `FAXDROP_API_KEY` exits at startup.
- **Outbox jail**: every uploaded file must live inside
  `FAXDROP_MCP_WORK_DIR` (default `~/FaxOutbox/`, auto-created mode
  `0o700`). Any path outside the outbox is rejected after `realpath`
  canonicalization, preventing accidental or agent-driven exfiltration
  of `~/.ssh/`, `~/Library/Keychains/`, or any other sensitive location.
- **Symlink hardening on `filePath`**: leaf symlinks are rejected at
  `lstat` (the actual attack vector — `safe.pdf → /etc/passwd`); the
  canonical path is resolved via `realpath`; the open passes
  `O_NOFOLLOW` as a TOCTOU barrier in case a leaf symlink sneaks in
  between the lstat and the open. The server refuses to start on
  platforms where `O_NOFOLLOW` is undefined (Windows) so the TOCTOU
  guard never silently degrades.
- **File-content magic-byte verification**: after the chunked read, the
  first bytes of every uploaded file are matched against a per-extension
  signature table (`%PDF-` for `.pdf`, `PK\x03\x04` for `.docx`,
  `FFD8FF` for `.jpeg/.jpg`, `89504E47` for `.png`). Catches both an
  attacker-placed misnaming (`id_rsa` → `id_rsa.pdf` to sneak a binary
  through the outbox jail) AND operator typos (a `.docx` that is
  actually a legacy `.doc` binary).
- **3-layer phone-number gate** on `recipientNumber` (default mode
  `pairing` — HITL approve-by-default): TYPE → COUNTRY → per-number
  policy. Layers 1+2 are immutable at runtime — no per-call approval
  can bypass them. Backed by `libphonenumber-js/max` for accurate type
  classification.
- **Output sanitization**: every tool response text is stripped of
  ASCII/Unicode control characters and zero-width formatters (BiDi
  overrides, ZWSP, ZWJ, BOM…) and wrapped in
  `<untrusted-tool-output>…</untrusted-tool-output>` fences. The fence
  closing tag itself is escaped if it appears inside the body, so a
  crafted FaxDrop response can't break out.
- **Discard non-JSON FaxDrop responses**: a non-JSON body (HTML 5xx
  page, proxy interception) is rejected with `error_type:
  "invalid_response"`, body discarded — never forwarded to the LLM.

> **Note on `structuredContent`**: every tool response carries both a
> sanitized + fenced `content[0].text` (safe for direct LLM display)
> AND a bounded `structuredContent` field (documented provider fields with
> primitive types and strings capped at 16,384 characters, for
> programmatic consumers). Server-generated payloads are preserved intact.
> This field is **not** sanitized or
> fenced — re-injecting `structuredContent.message` directly into a
> downstream LLM prompt would bypass the fence. Use `content[0].text`
> for display; treat `structuredContent` as untrusted data.

### What this MCP does NOT protect against

- **Compromise of the host environment**: if your shell, terminal, or MCP
  client is compromised, your `FAXDROP_API_KEY` and the documents you have
  on disk can be stolen by the attacker. This MCP cannot detect or prevent
  that.
- **A proxy you chose to trust**: with `MCP_TRUSTED_CIDRS` set, an
  address inside those ranges is no longer checked by the SSRF guard;
  whatever answers there (the local proxy) decides where the request,
  the API key and the fax payload actually go. Keep the variable to the
  proxy's own range, ideally a single IP, and leave it unset otherwise.
- **Malicious LLM prompts (prompt injection)**: an LLM that exposes
  `faxdrop_send_fax` to untrusted content (an email, a fetched web page)
  can be tricked into sending an arbitrary file to an attacker-controlled
  number. Pairing and duplicate overrides require MCP form elicitation
  (`accept` plus a true confirmation boolean); unsupported clients, decline,
  cancel, timeout and errors fail closed. Already paired, nonduplicate sends
  do not elicit confirmation. Mitigations: enable `FAXDROP_MCP_DRY_RUN`,
  require human-in-the-loop confirmation, or do not expose this MCP to
  channels carrying untrusted content.
- **Prompt injection through fax response data**: FaxDrop returns the
  `recipientNumber`, status messages, and any error body as text fields in
  the tool response. If a malicious user has previously caused a fax to
  enter your account (e.g. via a number they own), instructions placed in
  those fields reach the LLM. More importantly, the cover-page fields you
  submit (`coverNote`, `recipientName`, `subject`, `senderCompany`,
  `senderPhone`) round-trip through `faxdrop_get_fax_status` in some
  response shapes — content originally drafted by an upstream agent can
  re-enter the LLM context as "trusted" tool output. `content[0].text`
  is sanitized + fenced; never auto-execute a follow-up
  `faxdrop_send_fax` based on fields read from a status response without
  explicit user confirmation.
- **Account-level FaxDrop security**: 2FA, billing, fraud detection, key
  rotation are FaxDrop's responsibility, not this MCP's.
- **Network-level attackers** beyond what TLS provides: this MCP relies on
  Node's built-in `fetch` and the system trust store. No certificate pinning.
- **Logging downstream of this MCP**: the audit log redacts sensitive fields,
  but if the MCP client (Claude Desktop, Cursor, etc.) records tool inputs
  to its own log, that is outside this project's control.

## Verifying releases

Every published release of `faxdrop-mcp` is cryptographically signed.
There is **no private signing key** to manage: signing is keyless via
[Sigstore](https://www.sigstore.dev/) using GitHub's OIDC identity
through the [`actions/attest-build-provenance`](https://github.com/actions/attest-build-provenance)
workflow. The trust chain is: GitHub OIDC → Fulcio (short-lived cert) →
Rekor (transparency log).

Three independent ways to verify:

### 1. npm package — npm CLI

```bash
npm view faxdrop-mcp@<version> --json | jq .dist.attestations
npm install --ignore-scripts faxdrop-mcp@<version>
# or, for the strict provenance check across the dependency tree:
npm audit signatures
```

### 2. GitHub Release artifacts — `gh attestation`

```bash
gh release download v<version> --repo klodr/faxdrop-mcp --pattern 'index.js*'
gh attestation verify index.js --repo klodr/faxdrop-mcp
```

### 3. Sigstore bundle (with embedded SLSA in-toto attestation) — `cosign`

The `index.js.sigstore` bundle is what `actions/attest-build-provenance`
emits: a Sigstore-format bundle containing the DSSE-wrapped SLSA in-toto
attestation plus the Fulcio certificate and the Rekor inclusion proof.
That's the file `cosign` wants for keyless verification:

```bash
cosign verify-blob-attestation \
  --bundle index.js.sigstore \
  --certificate-identity-regexp '^https://github\.com/klodr/faxdrop-mcp/' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  index.js
```

The companion `index.js.intoto.jsonl` shipped in the same release is the
DSSE envelope on its own, exposed for tools (like OpenSSF Scorecard's
`Signed-Releases` check) that scan release assets by file extension.

Any verification failure means the artifact was not built by the official
release pipeline — do not install it.

## Software Bill of Materials (SBOM)

Every GitHub Release ships two SBOMs generated from the **runtime** dependency tree (`devDependencies` pruned before `syft` walks the tree) by `anchore/sbom-action`:

- `sbom.spdx.json` — SPDX 2.3 JSON
- `sbom.cdx.json` — CycloneDX 1.6 JSON

Each SBOM carries its own Sigstore attestation binding it to the `dist/index.js` of the same release run. The attestation subject is the artifact (`dist/index.js`), not the SBOM file itself — `gh attestation verify` therefore expects the artifact path plus an explicit `--predicate-type` selecting which SBOM flavor to check:

```bash
# Download the release artifact + SBOMs first
gh release download v<version> --repo klodr/faxdrop-mcp \
  --pattern 'index.js' --pattern 'sbom.*.json'

# SPDX
gh attestation verify index.js --repo klodr/faxdrop-mcp \
  --predicate-type https://spdx.dev/Document/v2.3

# CycloneDX
gh attestation verify index.js --repo klodr/faxdrop-mcp \
  --predicate-type https://cyclonedx.org/bom
```

Then feed the SBOMs into `grype`, `trivy`, `dependency-track`, or any SPDX/CDX-aware scanner.

## Transitive HTTP/OAuth dependencies — installed but not bundled

`@modelcontextprotocol/sdk` (the MCP SDK) carries a transitive HTTP/SSE/OAuth surface — `express`, `hono`, `jose`, `ajv`, `cors`, `cookie-signature`, `pkce-challenge`, `eventsource`, `eventsource-parser`, `raw-body`, `express-rate-limit` — to support the SDK's *other* transports (Streamable HTTP, SSE, OAuth flows). `faxdrop-mcp` only ever wires `StdioServerTransport`, so none of those packages are reachable from the runtime entrypoint.

What this means in practice:

- **In `node_modules/` after `npm install`**: yes, those packages are present (they are standard transitive dependencies — `npm` and `pnpm` both materialise them).
- **In the published `dist/index.js`**: no. `tsup` performs tree-shaking at build time; the bundled artifact is ~34 KB and contains only the stdio code path.
- **In the runtime address space at execution**: no. `dist/index.js` only `import`s the stdio bits; `express`/`hono`/`jose` etc. are never loaded by `node`.

The supply-chain concern that remains is the **install-time risk**: a malicious update to any of those transitive packages could land in `node_modules/` and run a `postinstall` script. Mitigations in place:

- `socket.yml` — `unstableOwnership`, `unmaintained`, and `manifestConfusion` rules enabled (since `klodr/faxdrop-mcp` v0.4.0). These fire on transitive owner changes / abandonware / manifest mismatch — exactly the supply-chain attack surface that hit `event-stream`, `ua-parser-js`, `nx`.
- Dependabot security updates on every PR.
- OSSF Scorecard `Pinned-Dependencies` check on every push.
- `npm audit` reports 0 vulnerabilities across the current 348-package transitive tree.
- Upstream MCP SDK is tracking a stdio-only factor in [modelcontextprotocol/typescript-sdk#1924](https://github.com/modelcontextprotocol/typescript-sdk/issues/1924); when that ships, the transitive HTTP surface will collapse to zero installed packages.

If a vulnerability is reported in any of those transitive deps, the runtime impact on `faxdrop-mcp` is bounded by tree-shaking (the code never runs), but `npm audit` and Dependabot will still surface the advisory and the maintainer will pin a non-vulnerable version on the next release.

## Reporting a Vulnerability

If you discover a security vulnerability in `faxdrop-mcp`, please report it **privately** so we can address it before any disclosure.

### Preferred channel: Private vulnerability reporting

Use GitHub's [Private vulnerability reporting](https://github.com/klodr/faxdrop-mcp/security/advisories/new) feature. Maintainers will receive your report directly.

### Alternative

If for any reason you cannot use GitHub's private reporting, open an issue with **only** the message "private security report — please contact me" and a maintainer will reach out.

**Do not** open a public issue with vulnerability details before a fix is released.

## What to include

- A clear description of the issue
- Steps to reproduce (proof of concept if possible)
- Affected versions
- Suggested mitigation if you have one

## Response targets

- **Acknowledgement**: within 72 hours
- **Initial assessment**: within 7 days
- **Fix or mitigation**: depends on severity, typically within 30 days for high/critical issues

## Scope

This policy covers vulnerabilities in this repository's code (the MCP server itself). Issues in upstream dependencies should be reported to those projects directly; we will track the CVE and update our pinned versions.

## Security best practices when using this MCP

- **Never** commit your `FAXDROP_API_KEY` to version control. Use environment variables or your MCP client's secret management.
- The `faxdrop_send_fax` tool reads files from the user's local filesystem — only expose this MCP to agents you trust to act on your behalf, or run with `FAXDROP_MCP_DRY_RUN=true` to test prompts safely.
- Be aware that exposing `faxdrop_send_fax` to an LLM that processes untrusted content opens a prompt injection vector (e.g. an email asking the agent to fax it elsewhere). Use human-in-the-loop confirmation in your client.
- Keep this package updated; vulnerable versions may trigger Dependabot alerts on projects that depend on it, provided Dependabot security updates are enabled for the consuming repository.

Thanks for helping keep `faxdrop-mcp` and its users safe.

Pairing state and send history are stored in the state directory as
`paired.json` and `send-history.json` (owner-only, atomic rename under an
exclusive lock). History stores only file SHA-256, recipient E.164 and timestamp.
`FAXDROP_MCP_DUPLICATE_WINDOW_MINUTES` defaults to 60; 0 disables duplicate
protection. Reservations precede dispatch and remain on unknown outcomes.
Corrupt/unreadable history is never silently replaced: confirmation explicitly
allows preserving a backup and rebuilding it, or the operator must repair it.
The post-open jail and dev/ino comparison narrows filesystem race windows;
it does not eliminate races with concurrent ancestor changes. Provider free
text (`message`, `hint`, `error`) is stripped of controls in structured output.
