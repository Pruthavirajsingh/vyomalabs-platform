"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const CASES = [
  {
    product: "Vyoma AI",
    title: "From scattered sources to a clear brief.",
    detail:
      "Bring reference material together, explore the question, and shape an argument you can review.",
    href: "/dashboard/chat",
    color: "#3157a3",
    image: "/images/vyoma-ai-pixel-sky.webp",
  },
  {
    product: "Vyoma OCR",
    title: "Make complex records easier to work with.",
    detail:
      "Read scanned documents and multilingual PDFs. Keep text, tables, and layout connected.",
    href: "/dashboard/documents",
    color: "#356aab",
    image: "/images/workspace-banner-mosaic.webp",
  },
  {
    product: "Vyoma Code",
    title: "Find the failure. Work through the fix.",
    detail:
      "Investigate a repository, trace an issue, and prepare code changes for review.",
    href: "/dashboard/code",
    color: "#4057b0",
    image: "/images/vyoma-ai-pixel-sky.webp",
  },
  {
    product: "Vyoma Predict",
    title: "Compare the pack before the launch.",
    detail:
      "Screen product and price variants with synthetic reactions, then validate the decision with real shoppers.",
    href: "/predict/demo",
    color: "#294c80",
    image: "/images/workspace-banner-mosaic.webp",
  },
  {
    product: "Vyoma Voice",
    title: "Turn spoken ideas into usable text.",
    detail:
      "Transcribe recordings and translate Indic speech for research, interviews, and everyday work.",
    href: "/dashboard/voice",
    color: "#4778b8",
    image: "/images/workspace-banner-mosaic.webp",
  },
  {
    product: "Vyoma Scraper",
    title: "Give web research a structure.",
    detail:
      "Collect public web information and organise the material for comparison and further analysis.",
    href: "/dashboard/scraper",
    color: "#2f6092",
    image: "/images/vyoma-ai-pixel-sky.webp",
  },
  {
    product: "Vyoma Sentinel",
    title: "Test what happens beyond the happy path.",
    detail:
      "Examine prompt injection, tool safety, and information exposure in an AI workflow.",
    href: "/dashboard/sentinel",
    color: "#354b91",
    image: "/images/workspace-banner-mosaic.webp",
  },
  {
    product: "Vyoma IndicLM",
    title: "Bring language models closer to the domain.",
    detail:
      "Define an adaptation workflow around Indian-language material, domain context, and evaluation.",
    href: "/dashboard/indic-lm",
    color: "#4b6d9e",
    image: "/images/vyoma-ai-pixel-sky.webp",
  },
  {
    product: "Vyoma Geo",
    title: "Read change across a landscape.",
    detail:
      "Explore satellite imagery across locations and time to investigate patterns and changes.",
    href: "/dashboard/geo",
    color: "#285b9b",
    image: "/images/workspace-banner-mosaic.webp",
  },
];

function UseCaseCard({
  item,
  index,
}: {
  item: (typeof CASES)[number];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const front = useRef<HTMLButtonElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  function reveal() {
    setFlipped(true);
    requestAnimationFrame(() => link.current?.focus({ preventScroll: true }));
  }
  function close() {
    setFlipped(false);
    requestAnimationFrame(() => front.current?.focus({ preventScroll: true }));
  }
  return (
    <article
      className="use-case-book"
      data-flipped={flipped}
      style={
        {
          "--book-color": item.color,
          "--book-turn": `${index * 23}deg`,
        } as CSSProperties
      }
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(e) => {
        if (
          e.pointerType === "mouse" &&
          !e.currentTarget.contains(document.activeElement)
        )
          setFlipped(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFlipped(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && flipped) {
          e.preventDefault();
          close();
        }
      }}
    >
      <div className="use-case-book-inner">
        <div
          className="use-case-book-face use-case-book-cover"
          inert={flipped}
          aria-hidden={flipped}
        >
          <button
            ref={front}
            type="button"
            onClick={reveal}
            aria-expanded={flipped}
            aria-controls={`use-case-${index}`}
            aria-label={`Read use case: ${item.title}`}
          >
            <span className="use-case-book-brand">{item.product}</span>
            <span className="use-case-thread-art" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <h3>{item.title}</h3>
            <span className="use-case-book-hint">
              Explore use case <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </button>
        </div>
        <div
          id={`use-case-${index}`}
          className="use-case-book-face use-case-book-reverse"
          inert={!flipped}
          aria-hidden={!flipped}
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 600px) 75vw, 270px"
          />
          <div className="use-case-book-back-copy">
            <span className="use-case-book-brand">{item.product}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <Link ref={link} href={item.href}>
              {item.product === "Vyoma Predict"
                ? "Explore the demo"
                : "Open workspace"}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <button
            className="use-case-book-close"
            type="button"
            onClick={close}
            aria-label={`Close ${item.product} use case`}
          >
            <X size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function HomeUseCases() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = track.current!;
    const update = () =>
      setEdges({
        start: element.scrollLeft < 2,
        end:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  function slide(direction: number) {
    const element = track.current;
    if (!element) return;
    const cardWidth =
      element.firstElementChild?.getBoundingClientRect().width || 260;
    element.scrollBy({
      left: direction * (cardWidth + 20),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section
      className="home-use-cases site-container"
      aria-labelledby="home-use-cases-heading"
    >
      <div className="home-section-heading">
        <h2 id="home-use-cases-heading">Use cases</h2>
        <div className="use-case-controls">
          <button
            type="button"
            onClick={() => slide(-1)}
            disabled={edges.start}
            aria-label="Previous use cases"
            aria-controls="home-use-case-track"
          >
            <ArrowLeft size={19} />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            disabled={edges.end}
            aria-label="Next use cases"
            aria-controls="home-use-case-track"
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div
        id="home-use-case-track"
        className="use-case-track"
        ref={track}
        role="region"
        aria-label="Product use cases, swipe or use the previous and next buttons"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            slide(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {CASES.map((item, index) => (
          <UseCaseCard key={item.product} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
