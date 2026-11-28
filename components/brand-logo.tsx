import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("brand-logo", className)}>
      <img
        className="brand-logo-light"
        src="/vyoma labs_blue_transparent_logo.webp"
        alt="Vyoma Labs"
      />
      <img
        className="brand-logo-dark"
        src="/vyoma labs_blue for black bg_transparent_logo.webp"
        alt="Vyoma Labs"
      />
    </span>
  );
}
