import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  getHearingsByJudgmentId,
  getJudgmentByIdFromStore,
  toggleCitationVerificationInStore,
} from "@/lib/judgmentStore";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function GET(_request, context) {
  const { id } = await context.params;
  const judgment = getJudgmentByIdFromStore(id);

  if (!judgment) {
    return NextResponse.json({ error: "Judgment not found" }, { status: 404 });
  }

  const hearings = getHearingsByJudgmentId(id);
  return NextResponse.json({ judgment, hearings });
}

export async function PATCH(request, context) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (user.role !== "Court Official" && user.role !== "Admin") {
    return NextResponse.json(
      {
        error:
          "Only a Court Official or Admin can verify or unverify official citations.",
      },
      { status: 403 }
    );
  }

  const { id } = await context.params;
  const body = await request.json();

  if (body.action === "toggleCitation" && body.citationId) {
    const updated = toggleCitationVerificationInStore(id, body.citationId);
    if (!updated) {
      return NextResponse.json(
        { error: "Judgment not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ judgment: updated });
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}
