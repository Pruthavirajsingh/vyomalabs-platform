import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEGAL_PAGES, LEGAL_UPDATED, getLegalPage } from "@/lib/legal";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return LEGAL_PAGES.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLegalPage((await params).slug);
  return {
    title: `${page?.title || "Legal"} | Vyoma Labs`,
    description: page?.description,
    robots: { index: false, follow: true },
  };
}
export default async function LegalPage({ params }: Props) {
  const page = getLegalPage((await params).slug);
  if (!page) notFound();
  return (
    <article className="site-container legal-page">
      <header>
        <p className="eyebrow">Vyoma Labs / Legal</p>
        <h1>{page.title}</h1>
        <p className="legal-date">Draft updated {LEGAL_UPDATED}</p>
        <p className="legal-description">{page.description}</p>
        <p className="legal-draft">
          Draft for review. These pages are not yet effective policies. Legal
          entity details, service operations, and applicable commercial terms
          require confirmation.
        </p>
      </header>
      <div className="legal-layout">
        <nav aria-label="Legal policies">
          {LEGAL_PAGES.map((item) => (
            <Link
              key={item.slug}
              href={`/legal/${item.slug}`}
              aria-current={item.slug === page.slug ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="legal-prose">
          <details className="legal-contents">
            <summary>On this page</summary>
            <ol>
              {page.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#section-${index + 1}`}>
                    {section.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
            </ol>
          </details>
          {page.sections.map((section, index) => (
            <section key={section.title} id={`section-${index + 1}`}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
          <p className="legal-contact">
            Questions?{" "}
            <a href="mailto:hello@vyomalabs.ai">hello@vyomalabs.ai</a>
          </p>
        </div>
      </div>
    </article>
  );
}
