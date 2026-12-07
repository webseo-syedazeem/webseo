import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

/*
 * Admin password hashing with scrypt (Node.js built-in crypto).
 * Stored format:  scrypt:N:r:p:salt:hash   (salt and hash are base64url)
 * The separator is ":" because "$" is expanded inside .env files.
 */
const DEFAULTS = { N: 32768, r: 8, p: 1 };
const KEY_LENGTH = 64;

function derive(password: string, salt: Buffer, length: number, options: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, length, { ...options, maxmem: 128 * 1024 * 1024 }, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, KEY_LENGTH, DEFAULTS);
  return ["scrypt", DEFAULTS.N, DEFAULTS.r, DEFAULTS.p, salt.toString("base64url"), key.toString("base64url")].join(":");
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, n, r, p, salt, hash] = stored.trim().split(":");
  const N = Number(n);
  const blockSize = Number(r);
  const parallelization = Number(p);

  // Reject malformed or unreasonably expensive parameters.
  if (
    scheme !== "scrypt" || !salt || !hash ||
    !Number.isInteger(N) || N < 16384 || N > 131072 || (N & (N - 1)) !== 0 ||
    blockSize !== 8 || !Number.isInteger(parallelization) || parallelization < 1 || parallelization > 4
  ) {
    return false;
  }

  const expected = Buffer.from(hash, "base64url");
  if (expected.length < 32) return false;

  try {
    const actual = await derive(password, Buffer.from(salt, "base64url"), expected.length, {
      N,
      r: blockSize,
      p: parallelization,
    });
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}
