"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    name: "Vyoma AI",
    title: "A question. A clearer direction.",
    description:
      "Bring your questions and reference material into one workspace.",
    href: "/dashboard/chat",
    action: "Open Vyoma AI",
  },
  {
    name: "Vyoma OCR",
    title: "From documents to useful information.",
    description:
      "Work with scanned records, layouts, and multilingual documents.",
    href: "/dashboard/documents",
    action: "Open Vyoma OCR",
  },
  {
    name: "Vyoma Code",
    title: "Your next change starts here.",
    description:
      "Keep repository context, code changes, and debugging requests together.",
    href: "/dashboard/code",
    action: "Open Vyoma Code",
  },
  {
    name: "Vyoma Voice",
    title: "Make room for every word.",
    description: "A workspace for transcription and Indian-language speech.",
    href: "/dashboard/voice",
    action: "Open Vyoma Voice",
  },
];

export function WorkspaceAnnouncement() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <aside
      className="workspace-announcement"
      aria-label="Workspace announcement"
    >
      <p>
        <strong>Your work, connected.</strong> Research, documents, code, and
        speech in one workspace.{" "}
        <Link href="/dashboard/home">
          Explore your tools <span aria-hidden="true">↗</span>
        </Link>
      </p>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
      >
        <X size={15} aria-hidden="true" />
      </button>
    </aside>
  );
}

export function WorkspaceFeatureCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    const visibility = () => setTabVisible(!document.hidden);
    update();
    visibility();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);
  const rotating =
    !paused && !hovered && !focused && !reduced && visible && tabVisible;
  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(
      () => setActive((value) => (value + 1) % slides.length),
      5500,
    );
    return () => clearInterval(timer);
  }, [rotating, active]);
  const select = (index: number) => {
    setActive((index + slides.length) % slides.length);
    setPaused(true);
  };
  return (
    <section
      ref={root}
      className="workspace-promo"
      aria-label="Explore Vyoma tools"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div
        className="workspace-promo-stage"
        aria-live={rotating ? "off" : "polite"}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.name}
            className={`workspace-promo-slide ${index === active ? "is-active" : ""}`}
            inert={index !== active}
            aria-hidden={index !== active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.name}`}
          >
            <Image
              src="/images/workspace-banner-mosaic.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 75vw"
            />
            <div className="workspace-promo-copy">
              <p className="workspace-promo-label">{slide.name}</p>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <Link href={slide.href} className="workspace-promo-action">
                {slide.action} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="workspace-promo-controls">
        <button
          type="button"
          aria-label="Previous feature"
          onClick={() => select(active - 1)}
        >
          <ChevronLeft size={16} />
        </button>
        <div className="workspace-promo-dots" aria-label="Choose a feature">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.name}
              aria-label={`Show ${slide.name}`}
              aria-pressed={active === index}
              onClick={() => select(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next feature"
          onClick={() => select(active + 1)}
        >
          <ChevronRight size={16} />
        </button>
        {!reduced && (
          <button
            type="button"
            aria-label={
              paused ? "Play feature rotation" : "Pause feature rotation"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </section>
  );
}
