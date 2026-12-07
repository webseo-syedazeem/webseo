import { ensureIndexes } from "@/lib/data/indexes";
import { getMongoDb } from "@/lib/mongodb";
import { getClientKey } from "@/lib/request";

export type ActivityAction =
  | "login.success"
  | "login.failed"
  | "login.locked"
  | "logout"
  | "post.created"
  | "post.updated"
  | "post.published"
  | "post.unpublished"
  | "post.deleted"
  | "seo.updated"
  | "seo.reset"
  | "settings.updated"
  | "media.uploaded"
  | "media.deleted"
  | "lead.status"
  | "lead.deleted";

export type ActivityEntry = {
  id: string;
  action: ActivityAction;
  actor: string;
  target: string;
  detail: string;
  client: string;
  createdAt: string;
};

type ActivityDocument = Omit<ActivityEntry, "id" | "createdAt"> & { createdAt: Date };

type ActivityInput = {
  /** Signed-in admin email; empty for failed sign-ins. */
  actor?: string;
  /** What was changed, e.g. a post slug or a page path. */
  target?: string;
  /** Short, non-sensitive note. */
  detail?: string;
};

async function collection() {
  const db = await getMongoDb();
  return db.collection<ActivityDocument>("admin_activity");
}

/**
 * Records an admin action. Entries are removed automatically after 180 days.
 *
 * Only pass names of things (a slug, a path, a file name). Never pass
 * passwords, cookies, tokens, or anything typed into the login form: a
 * password typed into the email box by mistake must not end up in a log.
 *
 * Logging never fails the action it describes.
 */
export async function logActivity(action: ActivityAction, input: ActivityInput = {}) {
  try {
    await ensureIndexes();
    await (await collection()).insertOne({
      action,
      actor: (input.actor ?? "").slice(0, 160),
      target: (input.target ?? "").slice(0, 200),
      detail: (input.detail ?? "").slice(0, 200),
      // Hashed IP address: tells sessions apart without storing the address.
      client: (await getClientKey()).slice(0, 8),
      createdAt: new Date(),
    });
  } catch (error) {
    console.warn("[activity] could not record", action, (error as Error).message);
  }
}

export async function listActivity(limit = 200): Promise<ActivityEntry[]> {
  const docs = await (await collection()).find({}).sort({ createdAt: -1 }).limit(limit).toArray();
  return docs.map((doc) => ({
    id: doc._id.toHexString(),
    action: doc.action,
    actor: doc.actor,
    target: doc.target,
    detail: doc.detail,
    client: doc.client,
    createdAt: doc.createdAt.toISOString(),
  }));
}
