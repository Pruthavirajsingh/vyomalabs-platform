import { NextResponse } from "next/server";
import { currentUser } from "@/lib/workspace-store";
export async function predictAuth(request: Request) {
  if (
    request.method !== "GET" &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  return (
    (await currentUser()) ||
    NextResponse.json({ error: "Please sign in again." }, { status: 401 })
  );
}
export async function boundedBody(
  request: Request,
  limit: number,
): Promise<Buffer> {
  if (Number(request.headers.get("content-length") || 0) > limit)
    throw new Error("The request is too large.");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("A request body is required.");
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new Error("The request is too large.");
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}
export function predictError(error: unknown, status = 400) {
  return NextResponse.json(
    {
      error:
        error instanceof Error
          ? error.message
          : "The request could not be completed.",
    },
    { status },
  );
}
