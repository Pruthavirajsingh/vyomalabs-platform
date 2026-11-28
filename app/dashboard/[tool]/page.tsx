import { notFound, redirect } from "next/navigation";
import { currentUser, listWork, studyCredits } from "@/lib/workspace-store";
import {
  WORKSPACE_PAGES,
  WORKSPACE_TOOLS,
  type WorkspacePage,
} from "@/lib/workspace";
import { Workspace } from "@/components/workspace/workspace";
import { getSpecialistDashboard } from "@/lib/dashboard-catalog";
import { SpecialistWorkspace } from "@/components/workspace/specialist-workspace";
import { PredictWorkspace } from "@/components/predict/predict-workspace";
import { studies } from "@/lib/predict/store";
import { liveConfiguration } from "@/lib/predict/engine";
export const runtime = "nodejs";
export default async function WorkspacePageView({
  params,
  searchParams,
}: {
  params: Promise<{ tool: string }>;
  searchParams: Promise<{ work?: string; filter?: string }>;
}) {
  const { tool } = await params;
  const { work, filter } = await searchParams;
  const specialist = getSpecialistDashboard(tool);
  if (!WORKSPACE_PAGES.includes(tool as WorkspacePage) && !specialist)
    notFound();
  const user = await currentUser();
  if (!user)
    redirect(`/auth/login?next=${encodeURIComponent(`/dashboard/${tool}`)}`);
  const items = listWork(
    user.id,
    specialist ? [specialist.id] : WORKSPACE_TOOLS.map((item) => item.id),
  );
  if (tool === "predict")
    return (
      <PredictWorkspace
        user={user}
        initialStudies={studies(user.id)}
        configuration={liveConfiguration()}
        initialCredits={studyCredits(user.id)}
      />
    );
  if (specialist)
    return (
      <SpecialistWorkspace
        key={specialist.id}
        id={specialist.id}
        user={user}
        initialWork={items.filter((item) => item.tool === specialist.id)}
      />
    );
  return (
    <Workspace
      key={`${tool}-${work || "new"}-${filter || "all"}`}
      page={tool as WorkspacePage}
      user={user}
      initialWork={items.filter((item) =>
        ["chat", "documents", "code", "voice"].includes(item.tool),
      )}
    />
  );
}
