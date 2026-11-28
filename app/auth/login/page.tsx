import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { WorkspaceAuthForm } from "@/components/workspace/auth-form";
import { currentUser } from "@/lib/workspace-store";
import { safeWorkspacePath } from "@/lib/workspace";
export const metadata: Metadata = {
  title: "Sign in | Vyoma Labs",
  robots: { index: false, follow: false },
};
export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const next = safeWorkspacePath((await searchParams).next);
  if (await currentUser()) redirect(next);
  return <WorkspaceAuthForm next={next} />;
}
