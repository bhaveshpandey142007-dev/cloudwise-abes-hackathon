import { sql } from "@vercel/postgres";
export async function ensureDb() {
  await sql`CREATE TABLE IF NOT EXISTS scenarios (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, workload JSONB NOT NULL,
    estimate JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
}
