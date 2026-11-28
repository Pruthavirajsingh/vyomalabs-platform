import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RESEARCH_POSTS,
  getResearchPost,
  getReadingTime,
} from "@/lib/research";
import { ResearchCover } from "@/components/research/research-cover";
import { ArticleNavigation } from "@/components/research/article-navigation";
import { ArticleActions } from "@/components/research/article-actions";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return RESEARCH_POSTS.map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getResearchPost((await params).slug);
  return post
    ? {
        title: `${post.title} | Vyoma Research`,
        description: post.summary,
        openGraph: {
          type: "article",
          title: post.title,
          description: post.summary,
        },
      }
    : { title: "Article not found | Vyoma Labs" };
}

export default async function ResearchArticlePage({ params }: Props) {
  const post = getResearchPost((await params).slug);
  if (!post) notFound();
  const sections = post.sections.map(({ id, title }) => ({ id, title }));
  const related = RESEARCH_POSTS.filter((item) => item.slug !== post.slug);
  return (
    <article className="research-article site-container">
      <header className="research-article-header">
        <Link href="/research" className="article-back">
          Research
        </Link>
        <h1>{post.title}</h1>
        <div className="article-byline">
          <span>{post.category}</span>
          <span>Vyoma Labs</span>
          <span>{getReadingTime(post)} min read</span>
        </div>
      </header>
      <figure className="article-cover">
        <ResearchCover kind={post.cover} preload />
      </figure>
      <ArticleNavigation sections={sections} />
      <div className="article-prose">
        <div id="overview" className="article-overview">
          {post.introduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {post.sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.points && (
              <ul>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <div className="article-end">
        <Link href="/research" className="text-link">
          All research
        </Link>
        <ArticleActions />
      </div>
      <aside
        className="article-related"
        aria-labelledby="related-research-heading"
      >
        <h2 id="related-research-heading">Continue reading</h2>
        <div>
          {related.map((item) => (
            <Link key={item.slug} href={`/research/${item.slug}`}>
              <ResearchCover
                kind={item.cover}
                sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1200px) 48vw, 552px"
              />
              <p className="research-meta">{item.category}</p>
              <h3>{item.title}</h3>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  );
}
