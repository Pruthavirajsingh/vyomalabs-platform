"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { CONTACT_EMAIL, CONTACT_HREF, PRODUCTS } from "@/lib/site-content";
import { OFFERINGS, OFFERING_GROUPS } from "@/lib/offerings";
import { BrandLogo } from "@/components/brand-logo";
import TileBand from "@/components/ui/tile-band";
import { LEGAL_PAGES } from "@/lib/legal";
import { getProductDestination } from "@/lib/product-destinations";

const GROUPS = [
  {
    name: "Products",
    links: PRODUCTS.map((product) => ({
      label: product.name,
      href: getProductDestination(product.slug),
    })),
  },
  ...OFFERING_GROUPS.map((group) => ({
    name: group,
    links: OFFERINGS.filter((offering) => offering.group === group).map(
      (offering) => ({
        label: offering.name,
        href: `/offerings/${offering.slug}`,
      }),
    ),
  })),
  {
    name: "Company",
    links: [
      { label: "About Vyoma", href: "/company" },
      { label: "Research", href: "/research" },
      { label: "Solutions", href: "/solutions" },
      { label: "Engineering", href: "/offerings" },
      { label: "Contact", href: "/contact" },
      { label: "Predict pricing", href: "/predict/pricing" },
    ],
  },
];

export function Footer() {
  const groups = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () =>
      groups.current?.querySelectorAll("details").forEach((item) => {
        item.open = media.matches;
      });
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <footer id="site-footer" className="directory-footer">
      <TileBand />
      <div className="footer-frame">
        <div className="footer-main">
          <div className="footer-introduction">
            <Link
              href="/"
              aria-label="Vyoma Labs home"
              className="footer-brand"
            >
              <BrandLogo className="h-9 max-w-48" />
            </Link>
            <p className="footer-description">
              Applied AI for complex information. A focused portfolio spanning
              language, documents, code, and the world around us.
            </p>
            <a href={CONTACT_HREF} className="footer-email">
              {CONTACT_EMAIL}
            </a>
            <Link href="/contact" className="footer-contact-link">
              Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div
              className="footer-socials"
              role="group"
              aria-label="Social platforms"
            >
              <a
                href="https://github.com/Tech-at-Upties/vyomalabs.ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website repository on GitHub (opens in a new tab)"
              >
                <Image
                  src="/images/social/github.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </a>
              <span role="img" aria-label="LinkedIn" title="LinkedIn">
                <Image
                  src="/images/social/linkedin.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </span>
              <span role="img" aria-label="X" title="X">
                <Image
                  src="/images/social/x.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </span>
            </div>
            <p className="footer-backing">
              Backed by{" "}
              <a
                href="https://tiesverse.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tiesverse Foundation (opens in a new tab)"
              >
                Tiesverse Foundation
              </a>
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <div ref={groups} className="offering-directory">
              {GROUPS.map((group) => (
                <details key={group.name} open className="footer-group">
                  <summary
                    onClick={(event) => {
                      if (window.matchMedia("(min-width: 768px)").matches)
                        event.preventDefault();
                    }}
                  >
                    {group.name}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </nav>
        </div>
        <nav className="footer-legal-links" aria-label="Legal policies">
          {LEGAL_PAGES.map((page) => (
            <Link key={page.slug} href={`/legal/${page.slug}`}>
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="footer-baseline">
          <p>© {new Date().getFullYear()} Vyoma Labs</p>
          <p className="footer-origin">
            Build in
            <Image
              src="/images/india-flag-apple.webp"
              width={22}
              height={22}
              alt="India"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
