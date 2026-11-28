import { getSpecialistDashboard, type SpecialistId } from "./dashboard-catalog";

export const WORKSPACE_TOOLS = [
  {
    id: "chat",
    product: "ai",
    name: "Vyoma AI",
    short: "AI",
    description: "Research, reason, and write in one workspace.",
  },
  {
    id: "documents",
    product: "ocr",
    name: "Vyoma OCR",
    short: "OCR",
    description: "Read scanned records and structure document information.",
  },
  {
    id: "code",
    product: "code",
    name: "Vyoma Code",
    short: "Code",
    description: "Work through repository changes, tests, and debugging.",
  },
  {
    id: "voice",
    product: "voice",
    name: "Vyoma Voice",
    short: "Voice",
    description: "Transcribe and translate Indian-language speech.",
  },
] as const;
export type ToolId = (typeof WORKSPACE_TOOLS)[number]["id"];
export const WORKSPACE_PAGES = [
  "home",
  "chat",
  "documents",
  "code",
  "voice",
  "history",
  "settings",
] as const;
export type WorkspacePage = (typeof WORKSPACE_PAGES)[number];
export function getWorkspaceHref(product: string) {
  const tool = WORKSPACE_TOOLS.find((item) => item.product === product);
  return tool
    ? `/dashboard/${tool.id}`
    : getSpecialistDashboard(product)
      ? `/dashboard/${product}`
      : undefined;
}
export function safeWorkspacePath(value: unknown) {
  return typeof value === "string" &&
    /^\/dashboard(?:\/(choose|home|chat|documents|code|voice|history|settings|scraper|sentinel|predict|indic-lm|geo))?$/.test(
      value,
    )
    ? value
    : "/dashboard/choose";
}
export type WorkspaceUser = {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
};
export type SavedWork = {
  id: string;
  tool: ToolId | SpecialistId;
  title: string;
  content: string;
  updatedAt: number;
};
