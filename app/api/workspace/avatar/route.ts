import { NextResponse } from "next/server";
import sharp from "sharp";
import { currentUser, setUserAvatar } from "@/lib/workspace-store";

export const runtime = "nodejs";
const MAX_BYTES = 5 * 1024 * 1024;

async function authorise(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const user = await currentUser();
  return (
    user ||
    NextResponse.json({ error: "Please sign in again." }, { status: 401 })
  );
}

export async function POST(request: Request) {
  const user = await authorise(request);
  if (user instanceof Response) return user;
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(
      request.headers.get("content-type") || "",
    )
  )
    return NextResponse.json(
      { error: "Choose a JPG, PNG, or WebP photo." },
      { status: 400 },
    );
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES)
    return NextResponse.json(
      { error: "Choose a photo under 5 MB." },
      { status: 413 },
    );
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing image");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return NextResponse.json(
          { error: "Choose a photo under 5 MB." },
          { status: 413 },
        );
      }
      chunks.push(value);
    }
    const image = sharp(Buffer.concat(chunks), {
      limitInputPixels: 25_000_000,
    });
    const metadata = await image.metadata();
    if (!["jpeg", "png", "webp"].includes(metadata.format || ""))
      throw new Error("Unsupported image");
    const output = await image
      .rotate()
      .resize(256, 256, { fit: "cover", position: "attention" })
      .webp({ quality: 85 })
      .toBuffer();
    const avatar = `data:image/webp;base64,${output.toString("base64")}`;
    setUserAvatar(user.id, avatar);
    return NextResponse.json(
      { avatar },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "This photo could not be read. Choose a JPG, PNG, or WebP under 5 MB and 25 megapixels.",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request) {
  const user = await authorise(request);
  if (user instanceof Response) return user;
  setUserAvatar(user.id, null);
  return NextResponse.json({ avatar: null });
}
