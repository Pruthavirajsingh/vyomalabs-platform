import type { Metadata } from "next";
import { PageIntro } from "@/components/marketing/page-intro";
import { SolutionExplorer } from "@/components/marketing/solution-explorer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Solutions | Vyoma Labs",
  description:
    "Explore Vyoma for research, data operations, software development, and multilingual information workflows.",
};

export default function SolutionsPage() {
  return (
    <div className="marketing-refresh solutions-refresh">
      <PageIntro
        eyebrow="Solutions"
        title="The right tools for the work ahead."
        description="Start with your workflow. Find the Vyoma products that connect your sources, your analysis, and the next step."
      >
        <Link href="/products" className="text-link">
          Explore all products ↗
        </Link>
      </PageIntro>
      <SolutionExplorer />
      <section className="site-container refresh-next-step">
        <div>
          <p className="eyebrow">Beyond a single tool</p>
          <h2>Need a system built around your workflow?</h2>
          <p>Explore integration, data pipelines, and custom engineering.</p>
        </div>
        <Link href="/offerings" className="button-primary">
          Explore engineering ↗
        </Link>
      </section>
    </div>
  );
}
