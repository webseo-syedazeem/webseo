import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { ensureIndexes } from "@/lib/data/indexes";
import { getMongoDb } from "@/lib/mongodb";
import { verifyPassword } from "@/lib/password";

const COOKIE_NAME = "webseo_admin";
const SESSION_HOURS = 12;

export type AdminSession = {
  email: string;
  expiresAt: number;
};

type SessionToken = AdminSession & { sid: string };

/** Server-side record of a signed-in session; deleting it signs the user out. */
type SessionDocument = {
  _id: string;
  email: string;
  credentials: string;
  createdAt: Date;
  expiresAt: Date;
};

function getSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET must be set to a random string of at least 32 characters",
    );
  }

  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

function encode(session: SessionToken) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(token: string | undefined): SessionToken | null {
  if (!token) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) {
    return null;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as SessionToken;

    if (
      typeof session.email !== "string" ||
      typeof session.sid !== "string" ||
      session.expiresAt < Date.now()
    ) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

async function sessions() {
  const db = await getMongoDb();
  return db.collection<SessionDocument>("admin_sessions");
}

/** Only a hash of the session id is stored, so a database leak can't be replayed. */
function sessionKey(sid: string) {
  return createHash("sha256").update(sid).digest("base64url");
}

/**
 * Fingerprint of the current admin login. It is saved with each session, so
 * changing the admin email, password or SESSION_SECRET signs everyone out.
 */
function credentialsFingerprint() {
  return sign(
    [
      process.env.ADMIN_EMAIL ?? "",
      process.env.ADMIN_PASSWORD_HASH ?? "",
      process.env.ADMIN_PASSWORD ?? "",
    ].join("\n"),
  );
}

let warnedAboutPlainPassword = false;

/**
 * Checks the submitted login against ADMIN_EMAIL and ADMIN_PASSWORD_HASH.
 * ADMIN_PASSWORD (plain text) is still accepted when no hash is set, so the
 * switch to the hash can be made without locking anyone out.
 */
export async function verifyCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const plainPassword = process.env.ADMIN_PASSWORD;

  if (!expectedEmail || (!passwordHash && !plainPassword)) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD_HASH must be configured");
  }
  getSecret();

  const emailMatches = safeEqual(
    email.trim().toLowerCase(),
    expectedEmail.trim().toLowerCase(),
  );

  let passwordMatches: boolean;
  if (passwordHash) {
    passwordMatches = await verifyPassword(password, passwordHash);
  } else {
    if (process.env.NODE_ENV === "production" && !warnedAboutPlainPassword) {
      warnedAboutPlainPassword = true;
      console.warn("[auth] ADMIN_PASSWORD is stored in plain text. Set ADMIN_PASSWORD_HASH instead (npm run hash-password).");
    }
    passwordMatches = safeEqual(password, plainPassword ?? "");
  }

  return emailMatches && passwordMatches;
}

export async function createSession(email: string) {
  const sid = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_HOURS * 60 * 60 * 1000;

  await ensureIndexes();
  await (await sessions()).insertOne({
    _id: sessionKey(sid),
    email,
    credentials: credentialsFingerprint(),
    createdAt: new Date(),
    expiresAt: new Date(expiresAt),
  });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, encode({ sid, email, expiresAt }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  });
}

/** Signs out: removes the session on the server, then the cookie. */
export async function destroySession() {
  const cookieStore = await cookies();
  const token = decode(cookieStore.get(COOKIE_NAME)?.value);

  if (token) {
    await (await sessions()).deleteOne({ _id: sessionKey(token.sid) }).catch(() => undefined);
  }

  cookieStore.delete(COOKIE_NAME);
}

/** Signs out every session, on all devices. */
export async function destroyAllSessions() {
  await (await sessions()).deleteMany({});
}

/**
 * The signed cookie alone is not enough: the session must also still exist
 * on the server. Looked up once per request.
 */
export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  const cookieStore = await cookies();
  const token = decode(cookieStore.get(COOKIE_NAME)?.value);
  if (!token) return null;

  try {
    const record = await (await sessions()).findOne({ _id: sessionKey(token.sid) });

    if (
      !record ||
      record.expiresAt.getTime() < Date.now() ||
      !safeEqual(record.credentials, credentialsFingerprint())
    ) {
      return null;
    }

    return { email: record.email, expiresAt: record.expiresAt.getTime() };
  } catch {
    // If the session can't be confirmed, treat the visitor as signed out.
    return null;
  }
});

/** Use at the top of every admin page and Server Action. */
export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}
