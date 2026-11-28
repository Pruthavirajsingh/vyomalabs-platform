import Link from "next/link";
import type { Metadata } from "next";
import { StudyResults } from "@/components/predict/study-results";
import type { Study } from "@/lib/predict/types";
import fixture from "@/lib/predict/demo-study.json";
import { generateTeardown } from "@/lib/predict/teardown";
export const metadata: Metadata = {
  title: "Predict interactive demo | Vyoma Labs",
  description:
    "Explore an illustrative synthetic study, compare variants, and download a sample executive PDF and CSV without signing in.",
};
export default async function PredictDemo() {
  const study = fixture as unknown as Study;
  const summaries = Object.fromEntries(
    await Promise.all(
      study.input.concepts.map(async (c) => [
        c.id,
        await generateTeardown(study, c.id),
      ]),
    ),
  );
  return (
    <section className="site-container predict-pricing predict-public-demo">
      <header className="predict-pricing-intro">
        <p className="eyebrow">Free interactive demo</p>
        <h1>Look inside a study.</h1>
        <p>
          An illustrative snack-pack comparison. These are fictional concepts
          and fixture reactions, not findings about real shoppers. No account or
          API credits needed.
        </p>
        <Link className="predict-price-primary" href="/predict/pricing#pilot">
          Discuss your own concept
        </Link>
      </header>
      <StudyResults study={study} demoSummaries={summaries} />
    </section>
  );
}
