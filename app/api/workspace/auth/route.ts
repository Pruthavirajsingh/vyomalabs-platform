import { NextResponse } from "next/server";
import {
  allowAuthAttempt,
  endSession,
  registerUser,
  startSession,
  verifyUser,
} from "@/lib/workspace-store";
import { safeWorkspacePath } from "@/lib/workspace";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return NextResponse.json(
      { error: "Request origin was not accepted." },
      { status: 403 },
    );
  if (Number(request.headers.get("content-length") || 0) > 8192)
    return NextResponse.json(
      { error: "Request is too large." },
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
  if (body.action === "logout") {
    await endSession();
    return NextResponse.json({ ok: true });
  }
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (
    !["login", "signup"].includes(body.action) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    password.length < 10 ||
    password.length > 128 ||
    (body.action === "signup" && (name.length < 2 || name.length > 80))
  ) {
    return NextResponse.json(
      {
        error:
          "Enter a valid email and a password of 10 to 128 characters. New accounts also need your name.",
      },
      { status: 400 },
    );
  }
  if (!allowAuthAttempt(email))
    return NextResponse.json(
      { error: "Too many attempts. Please try again in 15 minutes." },
      { status: 429 },
    );
  const user =
    body.action === "signup"
      ? await registerUser(email, name, password)
      : await verifyUser(email, password);
  if (!user)
    return NextResponse.json(
      {
        error:
          body.action === "signup"
            ? "An account could not be created. Try signing in or use a different email."
            : "Email or password is incorrect.",
      },
      { status: 400 },
    );
  await startSession(user.id);
  const destination = safeWorkspacePath(body.next);
  return NextResponse.json(
    {
      next:
        destination === "/dashboard/choose" || destination === "/dashboard"
          ? "/dashboard/choose"
          : `/dashboard/choose?next=${encodeURIComponent(destination)}`,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
