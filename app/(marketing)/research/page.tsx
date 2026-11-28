import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/marketing/page-intro";
import { ResearchCover } from "@/components/research/research-cover";
import { RESEARCH_AREAS, RESEARCH_POSTS, getReadingTime } from "@/lib/research";

export const metadata: Metadata = {
  title: "Research | Vyoma Labs",
  description:
    "Explore Vyoma's research agenda across AI evaluation, information ecosystems, model behaviour, quantitative analysis, and applied systems.",
};

export default function ResearchPage() {
  return (
    <div className="marketing-refresh research-refresh">
      <PageIntro
        eyebrow="Vyoma Research"
        title="Understand the systems. Examine the evidence."
        description="Research into model behaviour, information ecosystems, and applied AI. Explore the questions guiding our work and the methods we use to investigate them."
      >
        <Link href="#research-writing-heading" className="text-link">
          Read our perspectives ↓
        </Link>
      </PageIntro>
      <section
        className="site-container research-index"
        aria-labelledby="research-writing-heading"
      >
        <div className="research-section-heading">
          <h2 id="research-writing-heading">Writing & perspectives</h2>
          <p>Research agenda and methodological notes</p>
        </div>
        <div className="research-card-grid">
          {RESEARCH_POSTS.map((post, index) => (
            <Link
              key={post.slug}
              href={`/research/${post.slug}`}
              className="research-index-card"
            >
              <ResearchCover
                kind={post.cover}
                preload={index === 0}
                sizes="(max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) 44vw, 380px"
              />
              <div className="research-card-copy">
                <p className="research-meta">
                  {post.category} &middot; {getReadingTime(post)} min read
                </p>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <span className="text-link">Read the article</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section
        className="site-container research-directions"
        aria-labelledby="research-directions-heading"
      >
        <div>
          <p className="eyebrow">Research directions</p>
          <h2 id="research-directions-heading">
            A research agenda grounded in real systems.
          </h2>
        </div>
        <div>
          {RESEARCH_AREAS.map((area) => (
            <article key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="site-container refresh-next-step">
        <div>
          <p className="eyebrow">Research collaboration</p>
          <h2>Bring a question worth investigating.</h2>
          <p>
            Talk to us about evaluation, methods, datasets, and applied
            research.
          </p>
        </div>
        <Link href="/contact?interest=research" className="button-primary">
          Discuss research ↗
        </Link>
      </section>
    </div>
  );
}
