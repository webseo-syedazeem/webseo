// Saves a copy of every collection of the website database to a folder
// OUTSIDE this repository (../db-backups/<database>-<date>/).
//
//   npm run backup-db
//
// The connection string is read from .env.local; it is never printed.
// The backup contains contact-form messages: keep the folder private.
// Each file is newline-delimited Extended JSON, which MongoDB Compass and
// mongoimport can import again (types such as ObjectId and dates are kept).
import { createWriteStream } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BSON, MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "webseo";
if (!uri) {
  console.error("MONGODB_URI is not set (it is read from .env.local).");
  process.exit(1);
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const folder = path.resolve(repoRoot, "..", "db-backups", `${dbName}-${stamp}`);

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });

try {
  const db = client.db(dbName);
  const collections = (await db.listCollections({}, { nameOnly: true }).toArray())
    .map((entry) => entry.name)
    .filter((name) => !name.startsWith("system."))
    .sort();

  if (collections.length === 0) {
    console.error(`Database "${dbName}" has no collections. Nothing was saved.`);
    process.exitCode = 1;
  } else {
    await mkdir(folder, { recursive: true });
    const summary = { database: dbName, createdAt: new Date().toISOString(), collections: {} };

    for (const name of collections) {
      const collection = db.collection(name);
      const file = createWriteStream(path.join(folder, `${name}.jsonl`), { encoding: "utf8" });
      let written = 0;

      for await (const document of collection.find({})) {
        if (!file.write(`${BSON.EJSON.stringify(document, { relaxed: false })}\n`)) await once(file, "drain");
        written += 1;
      }
      file.end();
      await once(file, "finish");

      const expected = await collection.countDocuments({});
      const indexes = await collection.indexes();
      summary.collections[name] = { documents: written, indexes };

      const note = written === expected ? "" : `  (collection now has ${expected}: it changed during the backup)`;
      console.log(`OK    ${name}: ${written} documents${note}`);
    }

    await writeFile(path.join(folder, "_summary.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
    console.log(`\nBackup saved to:\n${folder}`);
  }
} catch (error) {
  console.error(`FAIL  ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
} finally {
  await client.close();
}
