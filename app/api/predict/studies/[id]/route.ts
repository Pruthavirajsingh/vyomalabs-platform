import { after, NextResponse } from "next/server";
import { predictAuth, boundedBody, predictError } from "@/lib/predict/http";
import {
  study,
  saveStudy,
  startStudy,
  deleteStudy,
  image,
} from "@/lib/predict/store";
import { liveConfiguration, executeStudy } from "@/lib/predict/engine";
import { validateStudy } from "@/lib/predict/validation";
import {
  studyCredits,
  studyCreditCovered,
  withStudyCredit,
} from "@/lib/workspace-store";
export const runtime = "nodejs";
export const maxDuration = 300;
type Context = { params: Promise<{ id: string }> };
export async function GET(request: Request, { params }: Context) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  const value = study(user.id, (await params).id);
  return value
    ? NextResponse.json(
        { study: value },
        { headers: { "Cache-Control": "no-store" } },
      )
    : NextResponse.json({ error: "Study not found." }, { status: 404 });
}
export async function POST(request: Request, { params }: Context) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  const id = (await params).id,
    current = study(user.id, id);
  if (!current)
    return NextResponse.json({ error: "Study not found." }, { status: 404 });
  try {
    const body = JSON.parse((await boundedBody(request, 50_000)).toString());
    if (body.action === "run") {
      if (
        current.input.mode === "live" &&
        !studyCreditCovered(user.id, id) &&
        studyCredits(user.id) === 0
      )
        return NextResponse.json(
          {
            code: "NO_STUDY_CREDITS",
            error:
              "You have 0 study credits. Request pilot access or an invoice.",
          },
          { status: 402 },
        );
      const config = liveConfiguration();
      if (
        current.input.mode === "live" &&
        (!config.available || body.confirmLive !== true)
      )
        throw new Error(
          "Live mode requires server configuration and confirmation to send the concept and persona context to OpenAI.",
        );
      if (current.input.mode === "live" && current.total > config.maxCalls)
        throw new Error(
          `This study needs ${current.total} reactions; the live call limit is ${config.maxCalls}. Reduce the panel or adjust the server limit.`,
        );
      const running =
        current.input.mode === "live"
          ? withStudyCredit(user.id, id, () => startStudy(user.id, id))
          : startStudy(user.id, id);
      after(() => executeStudy(user.id, id));
      return NextResponse.json(
        { study: running, studyCredits: studyCredits(user.id) },
        { status: 202 },
      );
    }
    if (body.action === "update") {
      if (current.status === "completed")
        throw new Error(
          "Duplicate a completed study to preserve its recorded results.",
        );
      const input = validateStudy(body.input);
      for (const c of input.concepts)
        if (c.image && !image(user.id, c.image.split("/").pop()!))
          throw new Error("A packaging image was not found for your account.");
      return NextResponse.json({ study: saveStudy(user.id, input, id) });
    }
    throw new Error("Unknown study action.");
  } catch (error) {
    if (error instanceof Error && error.message === "NO_STUDY_CREDITS")
      return NextResponse.json(
        {
          code: "NO_STUDY_CREDITS",
          error:
            "You have 0 study credits. Request a pilot or an invoice to activate live studies.",
        },
        { status: 402 },
      );
    return predictError(error);
  }
}
export async function DELETE(request: Request, { params }: Context) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  const id = (await params).id;
  if (!study(user.id, id))
    return NextResponse.json({ error: "Study not found." }, { status: 404 });
  try {
    deleteStudy(user.id, id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return predictError(error);
  }
}
