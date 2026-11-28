import { NextResponse } from "next/server";
import { predictAuth } from "@/lib/predict/http";
import { image } from "@/lib/predict/store";
export const runtime = "nodejs";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  const bytes = image(user.id, (await params).id);
  return bytes
    ? new Response(new Uint8Array(bytes), {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
        },
      })
    : NextResponse.json({ error: "Image not found." }, { status: 404 });
}
