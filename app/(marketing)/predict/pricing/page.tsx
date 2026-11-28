import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";
export const metadata: Metadata = {
  title: "Predict pricing | Vyoma Labs",
  description:
    "Synthetic concept screening for Indian consumer brands. Explore a public demo or request a manually onboarded pilot.",
};
export default async function PredictPricing({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const plan =
    (await searchParams).plan === "growth"
      ? "Growth Pack (5 studies), ₹79,999"
      : "Single Concept Study, ₹19,999";
  return (
    <section className="site-container predict-pricing">
      <header className="predict-pricing-intro">
        <p className="eyebrow">Vyoma Predict</p>
        <h1>
          Test the concept.
          <br />
          Then make the call.
        </h1>
        <p>
          Explore how shoppers might respond to your product, pack, and price
          before committing to the next launch.
        </p>
        <Link className="predict-price-secondary" href="/predict/demo">
          Explore the free interactive demo
        </Link>
      </header>
      <div className="predict-price-grid">
        <article>
          <p className="eyebrow">One launch decision</p>
          <h2>Single Concept Study</h2>
          <p className="predict-price">
            ₹19,999<span>one-time · plus applicable taxes</span>
          </p>
          <p>
            A focused screen of one concept and an alternative pack, price, or
            proposition.
          </p>
          <ul>
            <li>One live synthetic study with up to 3 variants</li>
            <li>Up to 150 synthetic draws per variant</li>
            <li>Tier 1 / Tier 2 and supported NCCS A/B/C filters</li>
            <li>Purchase-intent distributions and segment breakdowns</li>
            <li>Executive PDF and raw CSV exports</li>
          </ul>
          <Link
            className="predict-price-primary"
            href="/predict/pricing?plan=single#pilot"
          >
            Run your first study
          </Link>
        </article>
        <article>
          <p className="eyebrow">A sequence of launch decisions</p>
          <h2>Growth Pack</h2>
          <p className="predict-price">
            ₹79,999
            <span>5 studies · use within 6 months · plus applicable taxes</span>
          </p>
          <p>
            For teams iterating across a small portfolio of products, packs, and
            price points.
          </p>
          <ul>
            <li>Five live synthetic studies, manually activated</li>
            <li>Up to 3 variants within each study</li>
            <li>Up to 300 synthetic draws per variant</li>
            <li>The same cohort filters, PDF and CSV exports</li>
            <li>Direct onboarding and agreed study scheduling</li>
          </ul>
          <Link
            className="predict-price-primary"
            href="/predict/pricing?plan=growth#pilot"
          >
            Book a pilot
          </Link>
        </article>
      </div>
      <div className="predict-pricing-note">
        <h2>A screen for the next decision.</h2>
        <p>
          Synthetic reactions are generated from fictional seed profiles.
          Repeated draws are not independent consumers. Results are uncalibrated
          and should inform iteration, then be checked with real shoppers. Human
          panels, white-label reports, and shelf simulations are not included.
        </p>
        <p>
          Each new study uses one credit; retries of a failed study use the same
          credit. A variant limit applies per study, not unlimited new runs.
          Scope, availability, pack validity, and applicable taxes are confirmed
          in your written pilot agreement before payment. No automatic renewal.
        </p>
      </div>
      <section id="pilot" className="predict-pilot">
        <div>
          <p className="eyebrow">Manual onboarding</p>
          <h2>Bring us your next concept.</h2>
          <p>
            Tell us what you are testing, who you want to reach, and when you
            need to decide. We will agree the scope and arrange access and an
            invoice directly.
          </p>
          <p>
            This form prepares an email to hello@vyomalabs.ai. Review and send
            it in your email app, or copy the enquiry.
          </p>
        </div>
        <ContactForm
          key={plan}
          initialProduct="predict"
          initialMessage={`I would like to discuss ${plan} (plus applicable taxes).\n\nBrand / category:\nConcept or pack decision:\nTarget shoppers / market:\nNumber of variants:\nTarget date:\nPlease contact me about onboarding and an invoice.`}
        />
      </section>
    </section>
  );
}
