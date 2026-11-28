import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";
import { getOffering } from "@/lib/offerings";
import {
  CONTACT_EMAIL,
  CONTACT_HREF,
  getProduct,
  SOLUTIONS,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Contact | Vyoma Labs",
  description:
    "Contact Vyoma Labs about products, technical requirements, organisational workflows, and partnerships.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    product?: string;
    solution?: string;
    offering?: string;
    interest?: string;
  }>;
}) {
  const query = await searchParams;
  const interest =
    query.interest === "engineering" || query.interest === "research"
      ? query.interest
      : undefined;
  const product =
    typeof query.product === "string" ? getProduct(query.product) : undefined;
  const solution = SOLUTIONS.find((item) => item.id === query.solution);
  const offering =
    typeof query.offering === "string"
      ? getOffering(query.offering)
      : undefined;
  return (
    <section className="site-container contact-page">
      <div className="contact-layout">
        <div>
          <p className="eyebrow">Contact Vyoma Labs</p>
          <h1>Discuss your requirements.</h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">
            Whether you are evaluating a product, defining a technical use case,
            or exploring a partnership, tell us what you need to achieve.
          </p>
          <a
            href={CONTACT_HREF}
            className="mt-8 inline-block break-all text-xl text-brand underline decoration-brand/30 underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="mt-12 hidden border-t border-foreground/15 pt-6 md:block">
            <h2 className="text-xl">A useful starting point</h2>
            <ul className="mt-4 space-y-3 text-base leading-7 text-muted-foreground">
              <li>The problem or workflow you are addressing.</li>
              <li>The information, formats, and context involved.</li>
              <li>The result your team needs to deliver.</li>
            </ul>
          </div>
        </div>
        <ContactForm
          key={
            product?.slug ||
            offering?.slug ||
            solution?.id ||
            interest ||
            "general"
          }
          initialProduct={
            offering ? "offering:" + offering.slug : product?.slug || ""
          }
          initialMessage={
            solution
              ? `I would like to discuss a ${solution.name.toLowerCase()} workflow.\n\n`
              : interest
                ? `I would like to discuss ${interest === "research" ? "a research collaboration" : "an engineering project"}.\n\n`
                : ""
          }
        />
      </div>
    </section>
  );
}
