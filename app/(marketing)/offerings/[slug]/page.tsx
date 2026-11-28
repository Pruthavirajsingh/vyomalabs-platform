import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OFFERINGS, getOffering } from "@/lib/offerings";
import { PageIntro } from "@/components/marketing/page-intro";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return OFFERINGS.map((offering) => ({ slug: offering.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offering = getOffering((await params).slug);
  return offering
    ? {
        title: `${offering.name} | Vyoma Labs`,
        description: offering.description,
      }
    : { title: "Offering not found | Vyoma Labs" };
}

export default async function OfferingPage({ params }: Props) {
  const offering = getOffering((await params).slug);
  if (!offering) notFound();
  return (
    <>
      <PageIntro
        eyebrow={offering.group}
        title={offering.name}
        description={offering.description}
      >
        <Link
          href={`/contact?offering=${offering.slug}`}
          className="button-primary"
        >
          Discuss a project
        </Link>
      </PageIntro>
      <section className="site-container content-section">
        <div className="offering-scope">
          <div>
            <p className="section-kicker">Scope of work</p>
            <h2>
              A defined capability.
              <br />
              Shaped around your requirements.
            </h2>
            <Link href="/offerings" className="text-link">
              Explore engineering capabilities
            </Link>
          </div>
          <ul>
            {offering.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="page-endnote">
          <p>
            Define the workflow, the information involved, and the outcome
            required.
          </p>
          <Link
            href={`/contact?offering=${offering.slug}`}
            className="text-link"
          >
            Share your requirements
          </Link>
        </div>
      </section>
    </>
  );
}
