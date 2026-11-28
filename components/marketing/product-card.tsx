import Link from "next/link";
import {
  ChatCircleText,
  FileText,
  Code,
  GlobeHemisphereEast,
  ShieldCheck,
  Microphone,
  ChartLine,
  Translate,
  MapTrifold,
} from "@phosphor-icons/react/dist/ssr";
import type { Product } from "@/lib/site-content";
import { getProductDestination } from "@/lib/product-destinations";
import { getWorkspaceHref } from "@/lib/workspace";

export const PRODUCT_ICONS = {
  ai: ChatCircleText,
  ocr: FileText,
  code: Code,
  scraper: GlobeHemisphereEast,
  sentinel: ShieldCheck,
  voice: Microphone,
  predict: ChartLine,
  "indic-lm": Translate,
  geo: MapTrifold,
};

export function ProductCard({ product }: { product: Product }) {
  const Icon = PRODUCT_ICONS[product.slug];
  return (
    <Link
      href={getProductDestination(product.slug)}
      className="catalog-card group"
    >
      <div className="product-card-heading">
        <Icon
          className="size-6 shrink-0 text-brand"
          weight="duotone"
          aria-hidden="true"
        />
        <div>
          <p className="product-category">{product.category}</p>
          <h2>{product.name}</h2>
        </div>
      </div>
      <p className="product-card-description">{product.description}</p>
      <span className="product-card-action">
        {getWorkspaceHref(product.slug) ? "Open workspace" : "Explore product"}
      </span>
    </Link>
  );
}
