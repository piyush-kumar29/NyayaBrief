import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { addHearingToStore, getAllHearings } from "@/lib/judgmentStore";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { isWithin48Hours } from "@/lib/mockData";

export async function GET() {
  return NextResponse.json({ hearings: await getAllHearings() });
}

export async function POST(request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (!body.judgmentId || !body.scheduledAt || !body.purpose) {
    return NextResponse.json(
      { error: "Missing required hearing fields." },
      { status: 400 }
    );
  }

  const hearing = {
    id: `hr-${Date.now()}`,
    judgmentId: body.judgmentId,
    caseNumber: body.caseNumber || "Case Matter",
    caseTitle: body.caseTitle || "District Court Hearing",
    courtName: body.courtName || "District Court Bench",
    courtRoom: body.courtRoom || "Court Room 01",
    purpose: body.purpose,
    scheduledAt: body.scheduledAt,
    presidingOfficer: body.presidingOfficer || "Hon'ble Presiding Officer",
    stage: body.stage || "Arguments",
    isUrgent48h: isWithin48Hours(body.scheduledAt),
  };

  await addHearingToStore(hearing);
  return NextResponse.json({ hearing }, { status: 201 });
}
