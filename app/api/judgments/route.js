import { NextResponse } from "next/server";
import { getAllHearings, getAllJudgments } from "@/lib/judgmentStore";

export async function GET() {
  const [judgments, hearings] = await Promise.all([
    getAllJudgments(),
    getAllHearings(),
  ]);
  return NextResponse.json({ judgments, hearings });
}
