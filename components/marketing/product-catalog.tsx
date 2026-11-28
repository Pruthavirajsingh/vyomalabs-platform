"use client";

import { useState } from "react";
import { PRODUCTS, PRODUCT_GROUPS } from "@/lib/site-content";
import { ProductCard } from "./product-card";

export function ProductCatalog() {
  const [group, setGroup] = useState<string>("All products");
  const [query, setQuery] = useState("");
  const visible = PRODUCTS.filter(
    (product) =>
      (group === "All products" || product.group === group) &&
      [product.name, product.category, product.description].some((text) =>
        text.toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );

  return (
    <section
      className="site-container content-section"
      aria-label="Product catalogue"
    >
      <div className="catalog-controls">
        <div
          role="group"
          aria-label="Filter products by category"
          className="filter-list"
        >
          {PRODUCT_GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={group === item}
              onClick={() => setGroup(item)}
              className="filter-button"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="search-field">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            placeholder="Search products"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <p role="status" className="mb-6 text-sm text-muted-foreground">
        {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>
      {visible.length > 0 ? (
        <div className="catalog-grid">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <h2 className="text-2xl">No products match this search.</h2>
          <p className="mt-3 text-muted-foreground">
            Try a different term or view the complete portfolio.
          </p>
          <button
            type="button"
            className="button-secondary mt-6"
            onClick={() => {
              setQuery("");
              setGroup("All products");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
