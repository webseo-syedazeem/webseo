import { ensureIndexes } from "@/lib/data/indexes";
import { getMongoDb } from "@/lib/mongodb";

type RateLimitDocument = { _id: string; count: number; expiresAt: Date };

export type RateLimitState = {
  /** Events counted in the current window. */
  count: number;
  /** Seconds until the current window ends (0 when there is no window). */
  retryAfterSeconds: number;
};

async function collection() {
  const db = await getMongoDb();
  return db.collection<RateLimitDocument>("rate_limits");
}

function toState(doc: RateLimitDocument | null, now: number): RateLimitState {
  if (!doc || doc.expiresAt.getTime() <= now) return { count: 0, retryAfterSeconds: 0 };
  return { count: doc.count, retryAfterSeconds: Math.ceil((doc.expiresAt.getTime() - now) / 1000) };
}

/** Reads a counter without changing it. */
export async function readRateLimit(key: string): Promise<RateLimitState> {
  const now = Date.now();
  return toState(await (await collection()).findOne({ _id: key }), now);
}

/**
 * Counts one event in a fixed window stored in MongoDB, so the limit holds
 * across server instances and restarts. The update is a single atomic
 * operation: an expired (or missing) window starts again at 1.
 */
export async function hitRateLimit(key: string, windowMs: number): Promise<RateLimitState> {
  await ensureIndexes();

  const now = new Date();
  const active = { $gt: ["$expiresAt", now] };
  const counters = await collection();
  const increment = () =>
    counters.findOneAndUpdate(
      { _id: key },
      [
        {
          $set: {
            count: { $cond: [active, { $add: ["$count", 1] }, 1] },
            expiresAt: { $cond: [active, "$expiresAt", new Date(now.getTime() + windowMs)] },
          },
        },
      ],
      { upsert: true, returnDocument: "after" },
    );

  let doc: RateLimitDocument | null;
  try {
    doc = await increment();
  } catch (error) {
    // Two first-ever requests for the same key can both try to insert it.
    // One wins; the other gets a duplicate-key error and simply counts again
    // against the document that now exists.
    if ((error as { code?: number }).code !== 11000) throw error;
    doc = await increment();
  }

  return toState(doc, now.getTime());
}

export async function clearRateLimit(key: string) {
  await (await collection()).deleteOne({ _id: key });
}
