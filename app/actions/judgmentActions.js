"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import {
  addHearingToStore,
  toggleCitationVerificationInStore,
} from "@/lib/judgmentStore";
import { isWithin48Hours } from "@/lib/mockData";
import {
  extractFieldErrors,
  scheduleHearingSchema,
} from "@/lib/validations";

/**
 * Server Action: Toggle citation verification status with RBAC enforcement
 * (Court Official or Admin only) and revalidate the judgment workspace.
 */
export async function toggleCitationVerificationAction({
  judgmentId,
  citationId,
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);

  if (!user) {
    return { ok: false, error: "Authentication required." };
  }

  if (
    user.role !== "Court Official" &&
    user.role !== "COURT_OFFICIAL" &&
    user.role !== "Admin" &&
    user.role !== "ADMIN"
  ) {
    return {
      ok: false,
      error:
        "Only a Court Official or Admin can verify or unverify official citations.",
    };
  }

  if (!judgmentId || !citationId) {
    return { ok: false, error: "Missing judgment or citation identifier." };
  }

  const updated = await toggleCitationVerificationInStore(
    judgmentId,
    citationId
  );
  if (!updated) {
    return { ok: false, error: "Judgment record not found." };
  }

  revalidatePath(`/dashboard/judgments/${judgmentId}`);
  revalidatePath("/dashboard");

  return { ok: true, judgment: updated };
}

/**
 * Server Action: Schedule a new District Court hearing into the persisted docket
 * with Zod schema validation and Next.js path revalidation.
 */
export async function scheduleHearingAction(payload) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);

  if (!user) {
    return { ok: false, error: "Authentication required to schedule hearings." };
  }

  const parsed = scheduleHearingSchema.safeParse({
    date: payload?.date,
    time: payload?.time,
    stage: payload?.stage,
    courtRoom: payload?.courtRoom,
    purpose: payload?.purpose,
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: "Please review the highlighted hearing fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const { date, time, stage, courtRoom, purpose } = parsed.data;
  const scheduledAt = `${date}T${time}:00+05:30`;

  const hearing = {
    id: `hr-${Date.now()}`,
    judgmentId: payload.judgmentId,
    caseNumber: payload.caseNumber || "Case Matter",
    caseTitle: payload.caseTitle || "District Court Hearing",
    courtName: payload.defaultCourtName || "District Court Bench",
    courtRoom,
    purpose,
    scheduledAt,
    presidingOfficer: payload.defaultOfficer || "Hon'ble Presiding Officer",
    stage,
    isUrgent48h: isWithin48Hours(scheduledAt),
  };

  await addHearingToStore(hearing);
  revalidatePath(`/dashboard/judgments/${payload.judgmentId}`);
  revalidatePath("/dashboard");

  return { ok: true, hearing };
}
