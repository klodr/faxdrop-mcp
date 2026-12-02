/**
Phone-number gate: 3 successive blocking layers

  1. TYPE     — number must be one of ALLOWED_TYPES (env override).
  2. COUNTRY  — number's country must be in ALLOWED_COUNTRIES (env override).
  3. GATE     — per-number policy:
       open    — every number that passed 1+2 is allowed.
       pairing — only numbers in paired.json are allowed; new numbers can
                 be added at runtime via faxdrop_pair_number (still
                 subject to layers 1+2 — no bypass).
       closed  — only numbers in paired.json are allowed; runtime pairing
                 is disabled (paired.json is edited out-of-band only).

Layers 1 and 2 are immutable at runtime — no approval mechanism, no
environment override per call. The set of acceptable types/countries
is fixed at process start by env vars.

Default values match the typical US/CA fax use case (the only Mercury
customers FaxDrop currently serves) plus US territories.
*/

import { randomUUID } from "node:crypto";
import {
  closeSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, isAbsolute, join } from "node:path";
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js/max";
import type { CountryCode, PhoneNumberType } from "libphonenumber-js/max";

/**
Cheap format-only check (no type/country/gate). Useful for fields like
senderPhone that are printed on the cover page but not subject to the
3-layer recipient gate. libphonenumber's per-country plan tables make
this stricter than a generic E.164 regex (which would accept e.g.
+12000000000, structurally valid but not a real number).
*/
export function isValidE164(input: string): boolean {
  return isValidPhoneNumber(input);
}

// --- defaults (overridable by env) ---

const DEFAULT_ALLOWED_TYPES: readonly PhoneNumberType[] = Object.freeze([
  "FIXED_LINE",
  "FIXED_LINE_OR_MOBILE",
  "VOIP",
  "TOLL_FREE",
] as const);

const DEFAULT_ALLOWED_COUNTRIES: readonly CountryCode[] = Object.freeze([
  "US",
  "CA",
  "PR", // Puerto Rico
  "GU", // Guam
  "VI", // U.S. Virgin Islands
  "AS", // American Samoa
  "MP", // Northern Mariana Islands
] as const);

const GATE_MODES = ["open", "pairing", "closed"] as const;
export type GateMode = (typeof GATE_MODES)[number];

export function getMode(): GateMode {
  // Default 'pairing': any new recipient triggers an explicit user-approval
  // step (via faxdrop_pair_number) before the first fax. Once paired, the
  // number is allowed without further per-call approval. 'closed' is
  // strictly stricter (no runtime pairing) and 'open' is permissive — both
  // are opt-in via the env var.
  const raw = (process.env.FAXDROP_MCP_NUMBER_GATE ?? "pairing").toLowerCase();
  if ((GATE_MODES as readonly string[]).includes(raw)) return raw as GateMode;
  // Unknown value → fail-safe to closed (the strictest) and warn — don't
  // silently fall back to the permissive 'open'.
  console.error(`[phone-gate] Unknown FAXDROP_MCP_NUMBER_GATE='${raw}'; falling back to 'closed'.`);
  return "closed";
}

function parseList<T extends string | undefined>(
  env: string | undefined,
  fallback: readonly T[],
): readonly T[] {
  if (!env) return fallback;
  // Always uppercase: libphonenumber PhoneNumberType and CountryCode are both
  // uppercase. Lowercase env input (e.g. `fixed_line,voip`) used to silently
  // miss every comparison.
  const items = env
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter((s) => s.length > 0);
  return items.length > 0 ? (items as T[]) : fallback;
}

export function getAllowedTypes(): readonly PhoneNumberType[] {
  return parseList<PhoneNumberType>(process.env.FAXDROP_MCP_ALLOWED_TYPES, DEFAULT_ALLOWED_TYPES);
}

export function getAllowedCountries(): readonly CountryCode[] {
  return parseList<CountryCode>(
    process.env.FAXDROP_MCP_ALLOWED_COUNTRIES,
    DEFAULT_ALLOWED_COUNTRIES,
  );
}

// --- validation result ---

export interface GateOk {
  ok: true;
  e164: string;
  country: CountryCode;
  type: PhoneNumberType;
}

export type GateLayer = "parse" | "type" | "country" | "gate";

export interface GateFail {
  ok: false;
  layer: GateLayer;
  reason: string;
  hint?: string;
}

export type GateResult = GateOk | GateFail;

/**
Run layers 1 (TYPE) and 2 (COUNTRY) on the input number. Does NOT consult
paired.json — caller must call checkGate() separately for layer 3.
*/
export function validateTypeAndCountry(input: string): GateResult {
  let phone;
  try {
    phone = parsePhoneNumber(input);
  } catch {
    // Defensive catch: libphonenumber-js's `parsePhoneNumber` documents
    // throwing `ParseError` on empty/too-short inputs, but the exact
    // throw shape (ParseError vs TypeError vs plain Error) and the
    // exception types it surfaces have changed across minor versions
    // (1.10.x → 1.12.x). Catching unconditionally and collapsing every
    // failure mode to a single `layer: "parse"` GateFail keeps the gate
    // contract stable across `libphonenumber-js` upgrades — the LLM
    // never sees a leaked exception type or stack frame regardless of
    // which version is installed.
    return { ok: false, layer: "parse", reason: "Cannot parse phone number" };
  }
  if (!phone.isValid()) {
    return { ok: false, layer: "parse", reason: "Invalid phone number" };
  }
  /* v8 ignore next 7 -- defensive: libphonenumber-js's `isValid()` already
     filters numbers without a resolvable country, so reaching this branch
     would require an internal library shape change. Kept as a belt-and-
     suspenders fail-closed guard, not exercised by tests. */
  if (!phone.country) {
    return {
      ok: false,
      layer: "country",
      reason: "Country not allowed",
    };
  }
  const type = phone.getType();
  const allowedTypes = getAllowedTypes();
  if (!type || !allowedTypes.includes(type)) {
    // Don't leak ALLOWED_TYPES list or the env var name to the LLM-facing
    // text — an attacker with prompt-injection access could use the hint to
    // probe / nudge the user toward loosening the gate. Operators see the
    // policy via env vars; callers see only the gate decision.
    return {
      ok: false,
      layer: "type",
      reason: "Phone number type not allowed",
    };
  }
  const allowedCountries = getAllowedCountries();
  if (!allowedCountries.includes(phone.country)) {
    return {
      ok: false,
      layer: "country",
      reason: "Country not allowed",
    };
  }
  return {
    ok: true,
    e164: phone.number,
    country: phone.country,
    type,
  };
}

// --- paired.json storage (mode 0o600) ---

function getStateDirectory(): string {
  const directory = process.env.FAXDROP_MCP_STATE_DIR || join(homedir(), ".faxdrop-mcp");
  if (!isAbsolute(directory)) {
    throw new Error(`FAXDROP_MCP_STATE_DIR must be an absolute path; got: ${directory}`);
  }
  return directory;
}

function getPairedFile(): string {
  return join(getStateDirectory(), "paired.json");
}

const pairedState: { cache: Set<string> | null; isLoaded: boolean } = {
  cache: null,
  // Distinguishes "loaded as empty" from "load failed" (see comment below).
  isLoaded: false,
};
// `isLoaded` distinguishes "loaded as empty" from "load failed" (EACCES/EIO).
// When the load failed we MUST refuse to write — otherwise pairNumber would
// persist just the in-process additions and silently wipe any prior content
// on disk.

function loadPaired(): Set<string> {
  if (pairedState.cache) return pairedState.cache;
  const file = getPairedFile();
  try {
    const raw = readFileSync(file, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
      pairedState.cache = new Set(parsed);
      pairedState.isLoaded = true;
      return pairedState.cache;
    }
    console.error(`[phone-gate] paired.json has unexpected shape; ignoring.`);
    // Treat malformed-but-readable file as empty + loaded — re-writing it is
    // the recovery path (the user can inspect the prior file via .tmp/backup
    // if they care).
    pairedState.isLoaded = true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      // No file yet — empty, loaded, safe to write.
      pairedState.isLoaded = true;
    } else {
      console.error(`[phone-gate] failed to read ${file}: ${(error as Error).message}`);
      pairedState.isLoaded = false;
    }
  }
  pairedState.cache = new Set<string>();
  return pairedState.cache;
}

export function isPaired(e164: string): boolean {
  return loadPaired().has(e164);
}

/**
Sleep `ms` milliseconds without burning a CPU and without yielding the
event loop. Backed by `Atomics.wait` on a 1-slot Int32Array — the
standard "synchronous sleep" pattern in Node, used because pairNumber's
caller chain is sync (the wrapping handler is async, but `pairNumber`
itself is invoked from a sync codepath inside the tool).

The previous busy-wait pinned 100% of one core for the whole 25 ms
quantum and could iterate ~120 times under the 3 s timeout — visible
as a CPU spike in concurrent-MCP scenarios. Atomics.wait blocks the
thread cheaply (the kernel parks it) and returns "timed-out" exactly
`ms` later.
*/
const SLEEP_BUF = new SharedArrayBuffer(4);
const SLEEP_VIEW = new Int32Array(SLEEP_BUF);
function sleepSync(ms: number): void {
  // index 0, expectedValue 0 (slot is always 0 — never written), timeoutMs.
  // Wait returns "timed-out" because the value never changes.
  Atomics.wait(SLEEP_VIEW, 0, 0, ms);
}

/**
Acquire an exclusive lock on `lockPath` via O_EXCL+O_CREAT. Sleeps
between retries with `Atomics.wait` (no CPU pin) plus a small jitter
so multiple contending processes don't synchronise on the same wake
tick. Stale locks older than `staleMs` are reclaimed (covers a process
that crashed mid-write without releasing).
*/
function acquireLock(lockPath: string, timeoutMs = 3000, staleMs = 30_000): number {
  const start = Date.now();
  for (;;) {
    try {
      // wx = O_WRONLY | O_CREAT | O_EXCL — atomic create-or-fail.
      return openSync(lockPath, "wx", 0o600);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      // Stale lock recovery: a previous process may have crashed mid-write.
      try {
        const age = Date.now() - statSync(lockPath).mtimeMs;
        if (age > staleMs) {
          unlinkSync(lockPath);
          continue;
        }
      } catch {
        /*
        race: another process released between stat and unlink — retry
        */
      }
      if (Date.now() - start > timeoutMs) {
        throw new Error(
          `pair-number lock timeout after ${timeoutMs}ms (${lockPath}); another MCP instance may be hung`,
          { cause: error },
        );
      }
      // Sleep ~5–14 ms (jittered to break tick-synchronisation across
      // contending processes). Math.random gives us [0, 1); floor(× 10)
      // → integer 0–9; +5 → 5–14 ms. No CPU pin — the thread is parked
      // by the kernel until the timeout elapses.
      const sleepMs = 5 + Math.floor(Math.random() * 10);
      sleepSync(sleepMs);
    }
  }
}

function releaseLock(lockPath: string, fd: number): void {
  try {
    closeSync(fd);
  } catch {
    /*
    already closed
    */
  }
  try {
    unlinkSync(lockPath);
  } catch {
    /*
    already removed
    */
  }
}

// Same order as the default `Array#sort`: UTF-16 code units, not locale rules.
function compareCodeUnits(a: string, b: string): number {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/**
Add a number to paired.json (mode 0o600, atomic via rename).
Caller must have already passed validateTypeAndCountry — this function
does NOT re-validate (no bypass-by-pair).

Cross-process safe: takes an O_EXCL lock on `paired.json.lock`, then
re-reads the on-disk state under the lock (so a second MCP that paired
a different number between our loadPaired() and the rename does NOT
get clobbered), unions, writes, renames, releases.
*/
export function pairNumber(e164: string): void {
  // `isPaired` loads the cache; a failed load leaves it empty, so it cannot
  // short-circuit before the `isLoaded` guard below.
  if (isPaired(e164)) return;
  if (!pairedState.isLoaded) {
    // Load failed (e.g. EACCES) — refuse to write, otherwise we'd clobber
    // prior content with just `[e164]`. Surface the failure to the caller.
    throw new Error(
      `Cannot pair ${e164}: paired.json could not be read (see earlier error). Refusing to overwrite.`,
    );
  }
  const set = loadPaired();

  const file = getPairedFile();
  // mkdir mode 0o700 so the dir itself is owner-only.
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });

  const lockPath = `${file}.lock`;
  const lockFd = acquireLock(lockPath);
  try {
    // Re-read NOW (under the lock) so a peer process that paired a different
    // number between our loadPaired() and this point isn't dropped on rename.
    let onDisk: string[] = [];
    try {
      const raw = readFileSync(file, "utf8");
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
        onDisk = parsed;
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }

    // Build a snapshot (live cache is mutated only after rename succeeds —
    // otherwise the in-memory allow-list would diverge from disk on failure).
    const next = new Set<string>([...onDisk, ...set, e164]);
    const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`;
    writeFileSync(tmp, JSON.stringify([...next].toSorted(compareCodeUnits)), { mode: 0o600 });
    renameSync(tmp, file);
    pairedState.cache = next;
  } finally {
    releaseLock(lockPath, lockFd);
  }
}

export interface GatePass {
  ok: true;
}
export type GateCheck = GatePass | GateFail;

/**
Layer 3: per-number gate. Caller must have already passed
validateTypeAndCountry(); this only checks the per-number policy.
*/
export function checkGate(e164: string): GateCheck {
  const mode = getMode();
  if (mode === "open" || isPaired(e164)) return { ok: true };
  if (mode === "pairing") {
    return {
      ok: false,
      layer: "gate",
      reason: `Number ${e164} is not paired`,
      hint:
        `Pairing required (FAXDROP_MCP_NUMBER_GATE=pairing). ` +
        `Call faxdrop_pair_number with this recipientNumber to add it, then retry.`,
    };
  }
  // closed
  return {
    ok: false,
    layer: "gate",
    reason: `Number ${e164} is not paired`,
    hint:
      `Runtime pairing is disabled (FAXDROP_MCP_NUMBER_GATE=closed). ` +
      `Add the number manually to ${getPairedFile()} (or set FAXDROP_MCP_NUMBER_GATE=pairing) and retry.`,
  };
}

/**
Run all 3 layers (TYPE, COUNTRY, GATE) in order. Returns the first
failure or, on full pass, the parsed metadata. Convenience wrapper
around validateTypeAndCountry + checkGate.
*/
export function validateAll(input: string): GateResult {
  const tac = validateTypeAndCountry(input);
  if (!tac.ok) return tac;
  const gate = checkGate(tac.e164);
  return gate.ok ? tac : gate;
}

/**
Test-only: reset the in-memory cache.
*/
export function _resetPairedCache(): void {
  pairedState.cache = null;
  pairedState.isLoaded = false;
}
