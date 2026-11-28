import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PRODUCTS } from "@/lib/site-content";
import { RESEARCH_POSTS, getReadingTime } from "@/lib/research";
import {
  PRODUCT_WEBSITES,
  getProductDestination,
} from "@/lib/product-destinations";
import { HomeProductSearch } from "./home-product-search";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { HomeUseCases } from "./home-use-cases";

function TryProduct({
  product,
  className = "launch-link",
}: {
  product: keyof typeof PRODUCT_WEBSITES;
  className?: string;
}) {
  const name = PRODUCTS.find((item) => item.slug === product)!.name;
  return (
    <Link
      href={getProductDestination(product)}
      className={className}
      aria-label={`Try ${name}`}
    >
      Try {name}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

const PURPOSES: Record<string, string> = {
  scraper: "Collect and organise web information.",
  sentinel: "Evaluate AI security and model behaviour.",
  voice: "Transcribe and translate Indic speech.",
  predict: "Test concepts with synthetic consumer panels.",
  "indic-lm": "Adapt open-weight models to Indian domains.",
  geo: "Analyse satellite imagery and detect change.",
};

export function Home() {
  return (
    <div className="home">
      <section
        className="home-start site-container"
        aria-labelledby="home-title"
      >
        <a
          href="https://tiesverse.com"
          target="_blank"
          rel="noopener noreferrer"
          className="home-announcement"
          aria-label="Backed by Tiesverse Foundation (opens in a new tab)"
        >
          <span className="home-announcement-label">Backed by</span>
          <AnimatedShinyText>Tiesverse Foundation</AnimatedShinyText>
        </a>
        <h1 id="home-title">What would you like to work on?</h1>
        <p className="home-start-copy">
          Explore AI for research, documents, code, language, and data.
        </p>
        <HomeProductSearch />
        <nav className="home-shortcuts" aria-label="Explore Vyoma">
          <TryProduct product="ai" />
          <Link href="/products">
            Products
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/research">
            Research
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/offerings">
            Engineering
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </section>

      <section
        className="home-products site-container"
        aria-labelledby="home-products-heading"
      >
        <div className="home-section-heading">
          <h2 id="home-products-heading">Explore Vyoma</h2>
          <Link href="/products">
            View all products
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="home-product-feature">
          <article className="home-product-ai">
            <Image
              src="/images/vyoma-ai-pixel-sky.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 55vw"
              className="home-product-ai-art"
            />
            <div>
              <p className="home-category">Research & reasoning</p>
              <h3>Vyoma AI</h3>
            </div>
            <div>
              <h4>
                Research, reasoning,
                <br />
                and writing.
              </h4>
              <p>
                Bring your questions and reference material into one workspace.
                Develop an analysis and shape it into a brief or working draft.
              </p>
            </div>
            <div className="home-product-links">
              <TryProduct product="ai" />
              <Link href="/dashboard/chat">
                Explore Vyoma AI
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
          <div className="home-product-specialists">
            <article>
              <p className="home-category">Document intelligence</p>
              <h3>Vyoma OCR</h3>
              <p>
                Extract text and structure from scanned records, complex Indian
                documents, and multilingual PDFs.
              </p>
              <div className="home-product-links">
                <TryProduct product="ocr" />
                <Link
                  href="/dashboard/documents"
                  aria-label="Explore Vyoma OCR"
                >
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </article>
            <article>
              <p className="home-category">Autonomous coding agent</p>
              <h3>Vyoma Code</h3>
              <p>
                Understand repositories, change code, run tests, and investigate
                failures, with the result available for review.
              </p>
              <div className="home-product-links">
                <TryProduct product="code" />
                <Link href="/dashboard/code" aria-label="Explore Vyoma Code">
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
        <div className="home-product-index" aria-label="More Vyoma products">
          {PRODUCTS.filter(
            (product) => !["ai", "ocr", "code"].includes(product.slug),
          ).map((product) => (
            <Link key={product.slug} href={getProductDestination(product.slug)}>
              <div>
                <h3>{product.name}</h3>
                <p>{PURPOSES[product.slug]}</p>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <HomeUseCases />

      <section
        className="home-research site-container"
        aria-labelledby="home-research-heading"
      >
        <div className="home-section-heading">
          <h2 id="home-research-heading">From Vyoma Research</h2>
          <Link href="/research">
            View all research
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="home-research-grid">
          {RESEARCH_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/research/${post.slug}`}
              className="home-research-card"
            >
              <div className="home-research-card-heading">
                <span>{post.category}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              <span className="home-reading-time">
                {getReadingTime(post)} min read
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="home-organisations site-container"
        aria-labelledby="home-organisations-heading"
      >
        <div>
          <p className="home-eyebrow">Vyoma for organisations</p>
          <h2 id="home-organisations-heading">Bring AI into your work.</h2>
          <p>
            Explore our products, connect them to your workflows, or discuss a
            system built around your requirements.
          </p>
        </div>
        <div className="home-organisation-actions">
          <Link href="/contact" className="button-primary">
            Build with Vyoma
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link href="/offerings" className="home-text-link">
            Engineering capabilities
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
