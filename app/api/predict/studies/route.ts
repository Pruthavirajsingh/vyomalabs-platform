import { NextResponse } from "next/server";
import { predictAuth, boundedBody, predictError } from "@/lib/predict/http";
import { studies, saveStudy, image } from "@/lib/predict/store";
import { liveConfiguration } from "@/lib/predict/engine";
import { validateStudy } from "@/lib/predict/validation";
import { studyCredits } from "@/lib/workspace-store";
export const runtime = "nodejs";
export async function GET(request: Request) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  return NextResponse.json(
    {
      studies: studies(user.id),
      configuration: liveConfiguration(),
      studyCredits: studyCredits(user.id),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(request: Request) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  try {
    const input = validateStudy(
      JSON.parse((await boundedBody(request, 50_000)).toString()),
    );
    for (const c of input.concepts)
      if (c.image && !image(user.id, c.image.split("/").pop()!))
        throw new Error("A packaging image was not found for your account.");
    return NextResponse.json(
      { study: saveStudy(user.id, input) },
      { status: 201 },
    );
  } catch (error) {
    return predictError(error);
  }
}
