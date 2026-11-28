import type { Metadata } from "next";
import { PageIntro } from "@/components/marketing/page-intro";
import { ProductCatalog } from "@/components/marketing/product-catalog";

export const metadata: Metadata = {
  title: "Products | Vyoma Labs",
  description:
    "Explore Vyoma products for repository-level coding, document intelligence, AI security, Indic speech, domain-adapted models, forecasting, satellite imagery, and web data.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Vyoma portfolio"
        title="Specialised intelligence. Purposeful products."
        description="Each Vyoma product addresses a distinct part of the information lifecycle. Find the capability your work requires, then explore its role in your workflow."
      />
      <ProductCatalog />
    </>
  );
}
