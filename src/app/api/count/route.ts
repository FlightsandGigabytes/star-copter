import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);

  const result = await sql`SELECT COUNT(*)::int AS count FROM subscribers`;
  const count: number = result[0]?.count ?? 0;

  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
  );
}
