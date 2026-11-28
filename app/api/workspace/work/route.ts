import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import {
  currentUser,
  deleteWork,
  listWork,
  renameUser,
  saveWork,
} from "@/lib/workspace-store";
import { WORKSPACE_TOOLS, type ToolId } from "@/lib/workspace";
import {
  getSpecialistDashboard,
  type SpecialistId,
} from "@/lib/dashboard-catalog";
export const runtime = "nodejs";
export async function GET() {
  const user = await currentUser();
  return user
    ? NextResponse.json(
        { items: listWork(user.id) },
        { headers: { "Cache-Control": "no-store" } },
      )
    : NextResponse.json({ error: "Please sign in." }, { status: 401 });
}
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const user = await currentUser();
  if (!user)
    return NextResponse.json(
      { error: "Your session has expired. Please sign in again." },
      { status: 401 },
    );
  if (Number(request.headers.get("content-length") || 0) > 100_000)
    return NextResponse.json(
      { error: "This draft is too large." },
      { status: 413 },
    );
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (body.action === "profile") {
    if (
      typeof body.name !== "string" ||
      body.name.trim().length < 2 ||
      body.name.trim().length > 80
    )
      return NextResponse.json(
        { error: "Use a name between 2 and 80 characters." },
        { status: 400 },
      );
    renameUser(user.id, body.name.trim());
    return NextResponse.json({ ok: true });
  }
  if (body.action === "delete" && typeof body.id === "string") {
    deleteWork(user.id, body.id);
    return NextResponse.json({ ok: true });
  }
  if (
    (!WORKSPACE_TOOLS.some((t) => t.id === body.tool) &&
      !(typeof body.tool === "string" && getSpecialistDashboard(body.tool))) ||
    typeof body.content !== "string" ||
    !body.content.trim() ||
    body.content.length > 30_000 ||
    (body.id !== undefined &&
      (typeof body.id !== "string" || !/^[a-f0-9-]{36}$/.test(body.id)))
  )
    return NextResponse.json(
      { error: "Choose a tool and enter a draft of up to 30,000 characters." },
      { status: 400 },
    );
  const item = {
    id: body.id || randomUUID(),
    tool: body.tool as ToolId | SpecialistId,
    title: body.content.trim().split("\n")[0].slice(0, 80),
    content: body.content.trim(),
    updatedAt: Date.now(),
  };
  if (!saveWork(user.id, item))
    return NextResponse.json({ error: "Draft not found." }, { status: 404 });
  return NextResponse.json({ item });
}
