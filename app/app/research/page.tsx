"use client";

import React, { useState } from "react";
import { MOCK_INTELLIGENCE_ITEMS, IntelligenceItem } from "@/lib/mock-data";
import { MagnifyingGlass, Funnel, ShieldCheck, ArrowSquareOut, BookmarkSimple, Sparkle, CaretRight, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Defense", "Trade", "Energy", "Diplomacy"];

export default function ResearchPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDossier, setActiveDossier] = useState<IntelligenceItem | null>(null);

  const filteredItems = MOCK_INTELLIGENCE_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header & Controls */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="section-kicker text-[10px]">Intelligence Repository</div>
              <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
                Geopolitical Research Workbench
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs gap-1.5 font-medium">
                <BookmarkSimple className="size-3.5" weight="duotone" />
                <span>Saved Dossiers (3)</span>
              </Button>
            </div>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlass className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" weight="duotone" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search intelligence feeds, regions, or strategic terms..."
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border/80 text-xs text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer",
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground font-medium shadow-xs"
                      : "bg-secondary/80 text-muted-foreground hover:text-foreground border border-border/60"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Intelligence Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveDossier(item)}
              className="p-5 rounded-2xl surface surface-hover border border-border/80 space-y-4 cursor-pointer transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans font-medium uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="size-3.5" weight="duotone" />
                    <span>{item.confidenceScore}% Confidence</span>
                  </div>
                </div>

                <h3 className="font-heading font-medium text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-sans text-muted-foreground">
                <span>{item.region}</span>
                <span className="flex items-center gap-1 text-primary group-hover:translate-x-1 transition-transform font-medium">
                  <span>View Dossier</span>
                  <CaretRight className="size-3" weight="duotone" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {activeDossier && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setActiveDossier(null)}
        />
      )}

      {/* Side Dossier Detail Drawer */}
      {activeDossier && (
        <aside className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 lg:static lg:z-10 lg:w-96 border-l border-border/80 bg-background p-6 space-y-6 overflow-y-auto shadow-2xl transition-all">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono font-medium text-primary uppercase">Dossier #{activeDossier.id}</span>
            <button
              onClick={() => setActiveDossier(null)}
              className="p-1 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <span>Close</span>
              <X className="size-3.5" weight="duotone" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] text-muted-foreground"><span className="font-mono">{activeDossier.date}</span> • {activeDossier.region}</span>
              <h3 className="font-heading font-medium text-lg text-foreground leading-tight">
                {activeDossier.title}
              </h3>
            </div>

            <div className="p-3 rounded-xl bg-secondary/80 border border-border space-y-2">
              <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Executive Summary</div>
              <p className="text-xs text-foreground leading-relaxed">{activeDossier.summary}</p>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Key Strategic Implications</div>
              <ul className="space-y-2">
                {activeDossier.keyImplications.map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-mono">{activeDossier.sourcesCount} Verified Sources</span>
              <Button size="sm" className="text-xs gap-1.5 font-medium">
                <Sparkle className="size-3" weight="duotone" />
                <span>Export Brief</span>
              </Button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
