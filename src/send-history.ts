import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { acquireLock, getStateDirectory, releaseLock } from "./phone-gate.js";

interface Entry {
  hash: string;
  recipientNumber: string;
  timestamp: number;
}

export function duplicateWindowMs(): number {
  const raw = process.env.FAXDROP_MCP_DUPLICATE_WINDOW_MINUTES;
  const minutes = raw === undefined ? 60 : Number(raw);
  if (
    raw?.trim() !== "" &&
    Number.isFinite(minutes) &&
    minutes >= 0 &&
    Number.isSafeInteger(minutes * 60_000)
  )
    return minutes * 60_000;
  console.error("[send-history] Invalid FAXDROP_MCP_DUPLICATE_WINDOW_MINUTES; using 60.");
  return 60 * 60_000;
}

function load(file: string): Entry[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  if (
    !Array.isArray(parsed) ||
    !parsed.every((item: unknown) => {
      if (!item || typeof item !== "object") return false;
      const record = item as Record<string, unknown>;
      return (
        typeof record.hash === "string" &&
        /^[a-f0-9]{64}$/.test(record.hash) &&
        typeof record.recipientNumber === "string" &&
        /^\+[1-9]\d{1,14}$/.test(record.recipientNumber) &&
        typeof record.timestamp === "number" &&
        Number.isFinite(record.timestamp) &&
        record.timestamp >= 0
      );
    })
  )
    throw new Error("Invalid send history");
  return parsed as Entry[];
}

function save(file: string, entries: Entry[]): void {
  const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`;
  writeFileSync(tmp, JSON.stringify(entries), { mode: 0o600 });
  renameSync(tmp, file);
}

export type Reservation = { reason: string } | { release: () => void };

// No lock is held while eliciting or sending. A reservation is visible to peers.
export function reserveSend(
  bytes: Buffer,
  recipientNumber: string,
  window: number,
  isConfirmed = false,
): Reservation {
  if (window === 0) return { release: () => {} };
  const directory = getStateDirectory();
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const file = join(directory, "send-history.json");
  const lock = `${file}.lock`;
  const fd = acquireLock(lock);
  try {
    let entries: Entry[];
    try {
      entries = load(file);
    } catch {
      if (!isConfirmed)
        return {
          reason:
            "Cannot verify send history (unreadable or corrupt). Confirm to preserve it as a backup and start a new history, or repair send-history.json and retry.",
        };
      renameSync(file, `${file}.${randomUUID()}.backup`);
      entries = [];
    }
    const now = Date.now();
    entries = entries.filter((entry) => now - entry.timestamp < window);
    const hash = createHash("sha256").update(bytes).digest("hex");
    const previous = entries.findLast(
      (entry) => entry.hash === hash && entry.recipientNumber === recipientNumber,
    );
    if (previous && !isConfirmed)
      return {
        reason: `The same document was sent or reserved ${Math.max(0, Math.floor((now - previous.timestamp) / 60_000))} minutes ago.`,
      };
    const entry = { hash, recipientNumber, timestamp: now };
    // Distinguish reservations even when two accepted sends occur in one ms.
    while (
      entries.some(
        (record) =>
          record.hash === hash &&
          record.recipientNumber === recipientNumber &&
          record.timestamp === entry.timestamp,
      )
    )
      entry.timestamp++;
    entries.push(entry);
    save(file, entries);
    return {
      release: () => {
        const releaseFd = acquireLock(lock);
        try {
          save(
            file,
            load(file).filter(
              (record) =>
                !(
                  record.hash === hash &&
                  record.recipientNumber === recipientNumber &&
                  record.timestamp === entry.timestamp
                ),
            ),
          );
        } finally {
          releaseLock(lock, releaseFd);
        }
      },
    };
  } finally {
    releaseLock(lock, fd);
  }
}
