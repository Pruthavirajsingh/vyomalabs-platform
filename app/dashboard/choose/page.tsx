import { redirect } from "next/navigation";
import { currentUser } from "@/lib/workspace-store";
import { safeWorkspacePath } from "@/lib/workspace";
import { DashboardChooser } from "@/components/workspace/dashboard-chooser";

export const runtime = "nodejs";
export const metadata = { title: "Choose your dashboard | Vyoma Labs" };
export default async function ChooseDashboard({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await currentUser();
  const next = safeWorkspacePath((await searchParams).next);
  if (!user) redirect(`/auth/login?next=${encodeURIComponent(next)}`);
  return <DashboardChooser suggested={next} />;
}
