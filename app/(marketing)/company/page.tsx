import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/marketing/page-intro";

export const metadata: Metadata = {
  title: "Company | Vyoma Labs",
  description:
    "An AI company built in India, creating products, research, and engineering for a global audience. Backed by Tiesverse Foundation.",
};

export default function CompanyPage() {
  return (
    <div className="marketing-refresh company-refresh">
      <PageIntro
        eyebrow="Vyoma Labs"
        title="Built in India. Open to the world."
        description="We build AI products and the systems around them. Our work connects research, engineering, and the everyday tasks that make intelligence useful."
      >
        <Link href="/products" className="text-link">
          Explore Vyoma ↗
        </Link>
      </PageIntro>
      <section className="site-container company-purpose">
        <div className="company-purpose-copy">
          <p className="eyebrow">Our direction</p>
          <h2>
            Build the capability.
            <br />
            Make it useful.
          </h2>
          <p>
            India should have the ability to develop, understand, and shape its
            own AI systems. That conviction guides our work across models,
            applications, and the infrastructure that connects them.
          </p>
          <p>
            We build for people across languages, disciplines, and borders. The
            standard is practical: tools that preserve context, make their
            results open to review, and give people control over the next step.
          </p>
        </div>
        <div className="company-purpose-art">
          <Image
            src="/images/workspace-banner-mosaic.webp"
            alt="Blue floral forms in a fine mosaic pattern."
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
          />
        </div>
      </section>
      <section
        className="site-container company-pillars"
        aria-label="How we work"
      >
        {[
          {
            number: "01",
            title: "Products with a defined purpose",
            text: "Research, documents, code, and speech share a workspace. Specialised products address web data, evaluation, consumer research, language models, and geospatial analysis.",
            href: "/products",
            action: "Our products",
          },
          {
            number: "02",
            title: "Research that informs the system",
            text: "Our agenda examines model behaviour, information quality, and the methods used to evaluate both. Questions from real workflows help direct that work.",
            href: "/research",
            action: "Our research",
          },
          {
            number: "03",
            title: "Engineering around the requirement",
            text: "Custom applications, integrations, and data systems extend the work beyond a single product. Begin with the task, the constraints, and what a useful result means.",
            href: "/offerings",
            action: "Our engineering",
          },
        ].map((item) => (
          <article key={item.number}>
            <span className="eyebrow">{item.number}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <Link href={item.href} className="text-link">
              {item.action} ↗
            </Link>
          </article>
        ))}
      </section>
      <section className="site-container company-foundation">
        <p className="eyebrow">Our foundation</p>
        <div>
          <h2>A broader perspective on technology.</h2>
          <p>
            Vyoma grew from the TIES research, media, and technology ecosystem.
            That background connects technical work with the people,
            institutions, and information environments it serves.
          </p>
          <p>
            Backed by{" "}
            <a
              href="https://tiesverse.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tiesverse Foundation ↗
            </a>
          </p>
        </div>
      </section>
      <section className="site-container refresh-next-step">
        <div>
          <p className="eyebrow">Work with Vyoma</p>
          <h2>A shared ambition. A concrete next step.</h2>
          <p>
            Talk to us about a product, research collaboration, or engineering
            requirement.
          </p>
        </div>
        <Link href="/contact" className="button-primary">
          Start a conversation ↗
        </Link>
      </section>
    </div>
  );
}
