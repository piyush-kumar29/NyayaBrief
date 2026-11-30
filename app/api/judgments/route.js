import { NextResponse } from "next/server";
import { getAllHearings, getAllJudgments } from "@/lib/judgmentStore";

export async function GET() {
  const judgments = getAllJudgments();
  const hearings = getAllHearings();
  return NextResponse.json({ judgments, hearings });
}
