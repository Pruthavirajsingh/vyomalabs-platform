import { EXPANDED_SECTIONS } from "./legal-expanded";

export const LEGAL_UPDATED = "23 November 2026";

// Review drafts: confirm operator, deployment, and commercial details before launch.
export const LEGAL_PAGES = [
  {
    slug: "terms",
    label: "Terms",
    title: "Terms of Use",
    description:
      "Terms for Vyoma websites, workspace accounts, product use, and engineering engagements.",
  },
  {
    slug: "privacy",
    label: "Privacy",
    title: "Privacy Policy",
    description:
      "How Vyoma handles account information, saved requests, files, correspondence, and privacy choices.",
  },
  {
    slug: "cookies",
    label: "Cookies",
    title: "Cookies and Browser Storage",
    description:
      "An inventory of session cookies, theme and tour preferences, and browser controls.",
  },
  {
    slug: "acceptable-use",
    label: "Acceptable Use",
    title: "Acceptable Use Policy",
    description:
      "Responsible-use boundaries for Vyoma AI, OCR, Code, Voice, Scraper, Sentinel, and the wider portfolio.",
  },
  {
    slug: "cancellation-and-refunds",
    label: "Cancellations & Refunds",
    title: "Cancellations and Refunds",
    description:
      "How to request cancellation, identify applicable purchase terms, and raise billing concerns.",
  },
].map((page) => ({ ...page, sections: EXPANDED_SECTIONS[page.slug] }));

export function getLegalPage(slug: string) {
  return LEGAL_PAGES.find((page) => page.slug === slug);
}
