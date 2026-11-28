import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/marketing/page-intro";
import { OFFERINGS, OFFERING_GROUPS } from "@/lib/offerings";

export const metadata: Metadata = {
  title: "Engineering | Vyoma Labs",
  description:
    "AI development, software engineering, data systems, and automation capabilities from Vyoma Labs.",
};

export default function OfferingsPage() {
  return (
    <div className="marketing-refresh engineering-refresh">
      <PageIntro
        eyebrow="Engineering at Vyoma"
        title="Engineering for the way your organisation works."
        description="Connect AI, software, and data to an operational requirement. From a focused integration to a custom application, begin with the system you need to build."
      >
        <Link href="/contact?interest=engineering" className="button-primary">
          Discuss a project ↗
        </Link>
      </PageIntro>
      <nav
        className="site-container engineering-jump-links"
        aria-label="Engineering disciplines"
      >
        {OFFERING_GROUPS.map((group, index) => (
          <a href={`#discipline-${index + 1}`} key={group}>
            {group} ↓
          </a>
        ))}
      </nav>
      <section
        className="site-container content-section offering-index"
        aria-label="Engineering capabilities"
      >
        {OFFERING_GROUPS.map((group, index) => (
          <div
            key={group}
            className="offering-category"
            id={`discipline-${index + 1}`}
          >
            <h2>{group}</h2>
            <div>
              {OFFERINGS.filter((offering) => offering.group === group).map(
                (offering) => (
                  <Link
                    key={offering.slug}
                    href={`/offerings/${offering.slug}`}
                    className="offering-row"
                  >
                    <h3>{offering.name}</h3>
                    <p>{offering.description}</p>
                    <span>View capability</span>
                  </Link>
                ),
              )}
            </div>
          </div>
        ))}
      </section>
      <section className="site-container refresh-next-step">
        <div>
          <p className="eyebrow">Start with the requirement</p>
          <h2>Tell us what needs to work.</h2>
          <p>
            Share the workflow, existing systems, data constraints, and what
            success looks like.
          </p>
        </div>
        <Link href="/contact?interest=engineering" className="button-primary">
          Build with Vyoma ↗
        </Link>
      </section>
    </div>
  );
}
