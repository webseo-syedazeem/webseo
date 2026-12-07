// Creates the value for ADMIN_PASSWORD_HASH (scrypt, Node.js built-in crypto).
// Usage:  npm run hash-password      (asks for the password, input is hidden)
// The password is not saved or logged anywhere by this script.
import { randomBytes, scryptSync } from "node:crypto";

function ask(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(question);

    if (!stdin.isTTY) {
      let data = "";
      stdin.setEncoding("utf8");
      stdin.on("data", (chunk) => (data += chunk));
      stdin.on("end", () => resolve(data.replace(/\r?\n$/, "")));
      return;
    }

    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    stdin.on("data", function onData(char) {
      if (char === "\r" || char === "\n" || char === "\u0004") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.off("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (char === "\u0003") {
        process.exit(1);
      } else if (char === "\u007f" || char === "\b") {
        value = value.slice(0, -1);
      } else {
        value += char;
      }
    });
  });
}

const password = await ask("New admin password (min 12 characters): ");

if (password.length < 12) {
  console.error("Password must be at least 12 characters. Nothing was generated.");
  process.exit(1);
}

const N = 32768, r = 8, p = 1;
const salt = randomBytes(16);
const key = scryptSync(password.normalize("NFKC"), salt, 64, { N, r, p, maxmem: 128 * 1024 * 1024 });

console.log("\nAdd this variable (one line) to Vercel and to .env.local, then remove ADMIN_PASSWORD:\n");
console.log(`ADMIN_PASSWORD_HASH="${["scrypt", N, r, p, salt.toString("base64url"), key.toString("base64url")].join(":")}"`);
