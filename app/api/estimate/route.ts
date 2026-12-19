import { NextRequest, NextResponse } from "next/server";
import { estimate, Workload } from "@/lib/engine";
export async function POST(req:NextRequest) {
  try { const body = await req.json() as Workload; return NextResponse.json({ok:true,...estimate(body)}); }
  catch(e) { return NextResponse.json({ok:false,error:e instanceof Error?e.message:"Invalid request"}, {status:400}); }
}
