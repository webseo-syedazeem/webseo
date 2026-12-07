import { getAdminSession } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";

/**
 * Database health check for signed-in administrators only. Anyone else gets
 * a plain 404 and the database is not contacted, so the endpoint can't be
 * used to probe the site or to generate database load.
 */
export async function GET() {
  if (!(await getAdminSession())) {
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const database = await getMongoDb();
    await database.command({ ping: 1 });

    return Response.json({ status: "connected" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ status: "disconnected" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
