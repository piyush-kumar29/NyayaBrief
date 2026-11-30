import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import {
  getAllJudgments,
  getHearingsByJudgmentId,
  getJudgmentByIdFromStore,
} from "@/lib/judgmentStore";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { CaseDetailView } from "@/components/judgment/CaseDetailView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const judgment = await getJudgmentByIdFromStore(id);

  if (!judgment) {
    return {
      title: "Judgment Not Found",
      description: "The requested District Court judgment was not found.",
    };
  }

  return {
    title: `${judgment.caseNumber} — ${judgment.title}`,
    description: `${judgment.courtName} · ${judgment.legalBrief.ratioDecidendi}`,
  };
}

export default async function JudgmentDetailPage({ params, searchParams }) {
  const { id } = await params;
  const { fresh } = await searchParams;
  const judgment = await getJudgmentByIdFromStore(id);

  if (!judgment) {
    notFound();
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);

  const [hearings, allJudgments] = await Promise.all([
    getHearingsByJudgmentId(id),
    getAllJudgments(),
  ]);

  return (
    <CaseDetailView
      initialJudgment={judgment}
      initialHearings={hearings}
      allJudgments={allJudgments}
      user={user}
      isFreshUpload={fresh === "1"}
    />
  );
}
