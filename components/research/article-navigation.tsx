"use client";

import { useEffect, useState } from "react";

export function ArticleNavigation({
  sections,
}: {
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const nodes = ["overview", ...sections.map((section) => section.id)]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const update = () => {
      let current = "overview";
      for (const node of nodes)
        if (node.getBoundingClientRect().top <= 160) current = node.id;
      setActive(current);
    };
    let scheduled = false;
    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        update();
        scheduled = false;
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);
  const links = [{ id: "overview", title: "Overview" }, ...sections];
  return (
    <>
      <nav className="article-rail" aria-label="Article sections">
        {links.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={section.title}
            aria-current={active === section.id ? "location" : undefined}
          >
            <span>{section.title}</span>
          </a>
        ))}
      </nav>
      <details className="article-mobile-contents">
        <summary>In this article</summary>
        <nav aria-label="Article contents">
          {links.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
      </details>
    </>
  );
}
