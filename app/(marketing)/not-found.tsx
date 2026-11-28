import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-container content-section">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-6 text-4xl sm:text-5xl">
        Let’s find the right starting point.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">
        This page does not exist. Explore the product portfolio or return to
        Vyoma Labs.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/products" className="button-primary">
          Explore products
        </Link>
        <Link href="/" className="button-secondary">
          Return home
        </Link>
      </div>
    </section>
  );
}
