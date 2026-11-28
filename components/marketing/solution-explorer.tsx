"use client";

import Link from "next/link";
import { useState } from "react";
import { getProduct, SOLUTIONS } from "@/lib/site-content";
import { getProductDestination } from "@/lib/product-destinations";
import {
  VyomaProductIcon,
  type VyomaProductIconName,
} from "@/components/icons/vyoma-product-icon";

const productIcons: Record<string, VyomaProductIconName> = {
  ai: "chat",
  ocr: "documents",
  code: "code",
  voice: "voice",
};

export function SolutionExplorer() {
  const [selected, setSelected] = useState<string>(SOLUTIONS[0].id);
  const solution = SOLUTIONS.find((item) => item.id === selected)!;
  return (
    <section
      className="site-container content-section"
      aria-label="Explore solutions"
    >
      <div className="solution-layout">
        <div
          role="group"
          aria-label="Choose a workflow"
          className="solution-choices"
        >
          {SOLUTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === item.id}
              aria-controls="solution-detail"
              onClick={() => setSelected(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div
          id="solution-detail"
          className="solution-detail"
          aria-live="polite"
        >
          <p className="eyebrow">{solution.name}</p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
            {solution.title}
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground">
            {solution.description}
          </p>
          <ol className="solution-stages">
            {solution.stages.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
          <p className="mt-9 text-sm text-muted-foreground">
            Relevant products
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {solution.products.map((slug) => {
              const product = getProduct(slug)!;
              return (
                <Link
                  key={slug}
                  href={getProductDestination(slug)}
                  className="product-chip"
                >
                  {productIcons[slug] && (
                    <VyomaProductIcon name={productIcons[slug]} size={23} />
                  )}
                  {product.name}
                </Link>
              );
            })}
          </div>
          <Link
            href={`/contact?solution=${solution.id}`}
            className="button-primary mt-8"
          >
            Discuss this workflow
          </Link>
        </div>
      </div>
    </section>
  );
}
