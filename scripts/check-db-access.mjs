// Checks that a MongoDB user has exactly the access this website needs.
// Run it with the NEW restricted user BEFORE putting its URI on Vercel:
//
//   1. Put the new connection string in .env.local (MONGODB_URI=...)
//   2. npm run check-db
//
// The connection string is read from .env.local, so it never appears in the
// terminal or in shell history, and this script never prints it.
// It only touches a temporary collection (_access_check) and removes it again.
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "webseo";
if (!uri) {
  console.error("MONGODB_URI is not set (it is read from .env.local).");
  process.exit(1);
}

let userName = "(unknown)";
try {
  userName = decodeURIComponent(new URL(uri.replace(/^mongodb(\+srv)?:/, "http:")).username) || userName;
} catch {}
console.log(`Checking database user "${userName}" on database "${dbName}"`);
console.log();

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });
let failed = 0;
const step = async (label, run, { expectDenied = false } = {}) => {
  try {
    await run();
    if (expectDenied) {
      failed++;
      console.log(`WARN  ${label} — allowed, but this user should NOT be able to do it`);
    } else {
      console.log(`OK    ${label}`);
    }
  } catch (error) {
    if (expectDenied) {
      console.log(`OK    ${label} — denied, as it should be`);
    } else {
      failed++;
      console.log(`FAIL  ${label} — ${error.codeName ?? error.message}`);
    }
  }
};

await client.connect();
const db = client.db(dbName);
const temp = db.collection("_access_check");

console.log(`Database: ${dbName}\n\nWhat the website needs:`);
await step("connect and ping", () => db.command({ ping: 1 }));
await step("insert", () => temp.insertOne({ _id: "a", count: 1, slug: "a", expiresAt: new Date(Date.now() + 60_000), createdAt: new Date() }));
await step("read", () => temp.findOne({ _id: "a" }));
await step("count", () => temp.countDocuments({}));
await step("update", () => temp.updateOne({ _id: "a" }, { $set: { count: 2 } }));
await step("atomic counter (rate limiting)", () =>
  temp.findOneAndUpdate({ _id: "b" }, [{ $set: { count: { $add: [{ $ifNull: ["$count", 0] }, 1] } } }], { upsert: true, returnDocument: "after" }));
await step("create index", () => temp.createIndex({ createdAt: -1 }, { name: "createdAt" }));
await step("create unique index", () => temp.createIndex({ slug: 1 }, { name: "slug_unique", unique: true, sparse: true }));
await step("create expiry (TTL) index", () => temp.createIndex({ expiresAt: 1 }, { name: "expiresAt_ttl", expireAfterSeconds: 0 }));
await step("delete", () => temp.deleteMany({}));
await step("remove temporary collection", () => temp.drop());

console.log("\nWhat a restricted user should NOT be able to do:");
await step("list all databases on the cluster", () => client.db("admin").command({ listDatabases: 1, nameOnly: true }).then((r) => {
  if (r.databases.every((d) => d.name === dbName)) throw new Error("only own database visible");
}), { expectDenied: true });
await step("write to another database", () => client.db(`${dbName}_other_check`).collection("x").insertOne({ a: 1 }).then(() => client.db(`${dbName}_other_check`).dropDatabase()), { expectDenied: true });

await client.close();
console.log(failed ? `\n${failed} problem(s). Do not switch the website to this user yet.` : "\nAll good. This user is safe to use for the website.");
process.exit(failed ? 1 : 0);
