import { NextResponse } from "next/server";
import { predictAuth, boundedBody, predictError } from "@/lib/predict/http";
import {
  study,
  claimTeardown,
  saveTeardown,
  failTeardown,
} from "@/lib/predict/store";
import { generateTeardown, teardownKey } from "@/lib/predict/teardown";
import { teardownContext } from "@/lib/predict/teardown-types";
export const runtime = "nodejs";
export const maxDuration = 120;
export async function POST(request: Request) {
  const user = await predictAuth(request);
  if (user instanceof Response) return user;
  let key: string | undefined;
  try {
    // Resolve authoritative results by owner; never trust client-supplied scores or URLs.
    const body = JSON.parse((await boundedBody(request, 2048)).toString());
    if (typeof body.studyId !== "string" || typeof body.conceptId !== "string")
      throw new Error("Choose a completed study and concept.");
    const value = study(user.id, body.studyId);
    if (!value)
      return NextResponse.json({ error: "Study not found." }, { status: 404 });
    teardownContext(value, body.conceptId);
    key = teardownKey(value, body.conceptId);
    const claim = claimTeardown(user.id, value.id, key);
    if (claim.summary)
      return NextResponse.json(
        { summary: claim.summary, cached: true },
        { headers: { "Cache-Control": "no-store" } },
      );
    if (claim.pending)
      return NextResponse.json(
        { pending: true },
        {
          status: 202,
          headers: { "Cache-Control": "no-store", "Retry-After": "2" },
        },
      );
    const summary = await generateTeardown(value, body.conceptId);
    // The owner might have deleted the study while the model request was in flight.
    if (!study(user.id, value.id)) {
      failTeardown(user.id, key);
      return NextResponse.json(
        { error: "The study was deleted." },
        { status: 404 },
      );
    }
    saveTeardown(user.id, key, summary);
    return NextResponse.json(
      { summary, cached: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (key) failTeardown(user.id, key);
    return predictError(error);
  }
}
