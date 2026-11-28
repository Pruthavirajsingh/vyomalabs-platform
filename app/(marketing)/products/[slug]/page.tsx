import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getWorkspaceHref } from "@/lib/workspace";
import { getProduct, PRODUCTS } from "@/lib/site-content";
import { PRODUCT_ICONS } from "@/components/marketing/product-card";
import { getProductWebsite } from "@/lib/product-destinations";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found | Vyoma Labs" };
  return {
    title: `${product.name} | ${product.category}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Vyoma Labs`,
      description: product.description,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const workspace = getWorkspaceHref(slug);
  if (workspace) redirect(workspace);
  const Icon = PRODUCT_ICONS[product.slug];
  const website = getProductWebsite(product.slug);
  return (
    <>
      <header className="product-intro">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 text-sm text-muted-foreground"
          >
            <Link href="/products" className="hover:text-brand">
              Products
            </Link>
            <span className="mx-3" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{product.name}</span>
          </nav>
          <div className="product-intro-grid">
            <div>
              <p className="eyebrow">{product.category}</p>
              <p className="mt-6 text-xl text-brand">{product.name}</p>
              <h1 className="mt-4">{product.headline}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {website && (
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary"
                    aria-label={`Try ${product.name} (opens in a new tab)`}
                  >
                    Try {product.name}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={`/contact?product=${product.slug}`}
                  className={website ? "button-secondary" : "button-primary"}
                >
                  Discuss {product.name}
                </Link>
                {!website && (
                  <Link href="/solutions" className="button-secondary">
                    Explore solutions
                  </Link>
                )}
              </div>
            </div>
            <aside className="product-brief">
              <Icon
                className="size-9 text-brand"
                weight="duotone"
                aria-hidden="true"
              />
              <dl>
                <div>
                  <dt>Starting point</dt>
                  <dd>{product.input}</dd>
                </div>
                <div>
                  <dt>What it supports</dt>
                  <dd>{product.output}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </header>
      <section className="site-container content-section">
        <div className="section-heading-grid">
          <h2 className="text-3xl leading-tight sm:text-4xl">
            A focused role.
            <br />A practical outcome.
          </h2>
          <p className="text-base leading-8 text-muted-foreground">
            {product.detail}
          </p>
        </div>
        <div className="capability-grid">
          {product.capabilities.map((item) => (
            <article key={item.title}>
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>
        <div className="product-audience">
          <p className="eyebrow">Designed for</p>
          <ul>
            {product.audiences.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
