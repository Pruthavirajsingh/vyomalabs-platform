import { getWorkspaceHref } from "./workspace";
// Retained for future standalone deployment; workspace entry takes precedence.
export const PRODUCT_WEBSITES = {
  ai: "https://chat.vyomalabs.ai",
  ocr: "https://ocr.vyomalabs.ai",
  code: "https://code.vyomalabs.ai",
} as const;

export function getProductWebsite(slug: string): string | undefined {
  return Object.entries(PRODUCT_WEBSITES).find(([key]) => key === slug)?.[1];
}
export function getProductDestination(slug: string) {
  return getWorkspaceHref(slug) || `/products/${slug}`;
}
