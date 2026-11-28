import sharp from "sharp";
import { NextResponse } from "next/server";
import { predictAuth, boundedBody, predictError } from "@/lib/predict/http";
import { addImage } from "@/lib/predict/store";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  try {
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(
        request.headers.get("content-type") || "",
      )
    )
      throw new Error("Choose a JPG, PNG, or WebP packaging image.");
    const bytes = await boundedBody(request, 5 * 1024 * 1024),
      source = sharp(bytes, { limitInputPixels: 25_000_000 });
    const meta = await source.metadata();
    if (!["png", "jpeg", "webp"].includes(meta.format || ""))
      throw new Error("Unsupported packaging image.");
    const output = await source
      .rotate()
      .resize({
        width: 1024,
        height: 1024,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toBuffer();
    return NextResponse.json({ image: addImage(user.id, output) });
  } catch {
    return predictError(
      new Error(
        "Choose a readable JPG, PNG, or WebP under 5 MB and 25 megapixels.",
      ),
    );
  }
}
