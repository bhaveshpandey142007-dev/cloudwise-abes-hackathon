import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { ensureDb } from "@/lib/db";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}) {
  try { const {id}=await params; await ensureDb(); const r=await sql`SELECT id,name,workload,estimate,created_at FROM scenarios WHERE id=${id}`; if(!r.rows[0]) return NextResponse.json({ok:false,error:"Scenario not found"},{status:404}); return NextResponse.json({ok:true,scenario:r.rows[0]}); }
  catch { return NextResponse.json({ok:false,error:"Database unavailable"},{status:503}); }
}
