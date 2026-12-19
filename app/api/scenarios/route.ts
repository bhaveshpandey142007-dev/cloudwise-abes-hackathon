import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { sql } from "@vercel/postgres";
import { ensureDb } from "@/lib/db";
import { estimate, Workload } from "@/lib/engine";
export async function GET() {
  try { await ensureDb(); const r=await sql`SELECT id,name,created_at FROM scenarios ORDER BY created_at DESC LIMIT 30`; return NextResponse.json({ok:true,scenarios:r.rows}); }
  catch(e) { return NextResponse.json({ok:false,error:"Database not configured. Add POSTGRES_URL in Vercel/local environment."},{status:503}); }
}
export async function POST(req:NextRequest) {
  try {
    const body=await req.json(); const workload=body.workload as Workload; const result=estimate(workload);
    await ensureDb(); const id=randomUUID().slice(0,8); const name=String(body.name||"Untitled scenario").slice(0,80);
    await sql`INSERT INTO scenarios(id,name,workload,estimate) VALUES(${id},${name},${JSON.stringify(workload)},${JSON.stringify(result)})`;
    return NextResponse.json({ok:true,id,url:`/scenario/${id}`}, {status:201});
  } catch(e) { return NextResponse.json({ok:false,error:e instanceof Error?e.message:"Could not save scenario. Check database connection."},{status:400}); }
}
