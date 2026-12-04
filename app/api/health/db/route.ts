import { getMongoDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const database = await getMongoDb();
    await database.command({ ping: 1 });

    return Response.json({ status: "connected" });
  } catch {
    return Response.json({ status: "disconnected" }, { status: 503 });
  }
}
