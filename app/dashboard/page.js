import { Suspense } from "react";
import { cookies } from "next/headers";
import { getAllHearings, getAllJudgments } from "@/lib/judgmentStore";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { listSafeUsers } from "@/lib/userStore";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = await verifySessionToken(token);

  const [judgments, hearings, adminUsers] = await Promise.all([
    getAllJudgments(),
    getAllHearings(),
    user?.role === "Admin" || user?.role === "ADMIN"
      ? listSafeUsers()
      : Promise.resolve(undefined),
  ]);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F2B863] flex items-center justify-center font-mono text-xs text-[#06272B]">
          Loading Judicial Workspace…
        </div>
      }
    >
      <DashboardOverview
        initialJudgments={judgments}
        initialHearings={hearings}
        user={user}
        adminUsers={adminUsers}
      />
    </Suspense>
  );
}
