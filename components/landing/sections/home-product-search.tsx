"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  MagnifyingGlass,
  ArrowRight,
  X,
} from "@phosphor-icons/react";
import { PRODUCTS } from "@/lib/site-content";
import { getProductDestination } from "@/lib/product-destinations";

export function HomeProductSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const firstResult = useRef<HTMLAnchorElement>(null);
  const suppressNextFocus = useRef(false);
  const matches = PRODUCTS.filter((product) =>
    [
      product.name,
      product.category,
      product.description,
      product.input,
      product.output,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div
      className="home-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          if (document.activeElement !== input.current)
            suppressNextFocus.current = true;
          input.current?.focus();
          setOpen(false);
        } else if (
          event.key === "ArrowDown" &&
          document.activeElement === input.current &&
          open &&
          matches.length
        ) {
          event.preventDefault();
          firstResult.current?.focus();
        }
      }}
    >
      <form
        role="search"
        aria-label="Find a Vyoma product"
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(true);
          requestAnimationFrame(() => firstResult.current?.focus());
        }}
      >
        <MagnifyingGlass size={21} aria-hidden="true" />
        <label htmlFor="home-product-search" className="sr-only">
          Search products by name or task
        </label>
        <input
          ref={input}
          id="home-product-search"
          type="search"
          placeholder="Search products by name or task"
          autoComplete="off"
          value={query}
          onFocus={() => {
            if (suppressNextFocus.current) suppressNextFocus.current = false;
            else setOpen(true);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          aria-controls={open ? "home-product-results" : undefined}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear product search"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            <X size={17} aria-hidden="true" />
          </button>
        )}
        <button type="submit" aria-label="Show matching products">
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </form>
      {open && (
        <div id="home-product-results" className="home-search-results">
          <p role="status">
            {matches.length
              ? `${matches.length} matching ${matches.length === 1 ? "product" : "products"}`
              : "No matching products. Try another name or task."}
          </p>
          <ul>
            {matches.map((product, index) => {
              return (
                <li key={product.slug}>
                  <Link
                    ref={index === 0 ? firstResult : undefined}
                    href={getProductDestination(product.slug)}
                  >
                    <span>
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/products" className="home-search-all">
            View all products
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
