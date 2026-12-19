import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({status:"ok",service:"CloudWise",roll_no:"2500321530053",problem:2,commit:process.env.VERCEL_GIT_COMMIT_SHA || "local"}); }
