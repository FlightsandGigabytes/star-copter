import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

// Never cache: always read the live total from Neon on every request.
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);

  // Plain unfiltered total — one row per subscriber, no WHERE clause.
  const result = await sql`SELECT COUNT(*)::int AS count FROM subscribers`;
  const count: number = result[0]?.count ?? 0;

  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
  );
}
