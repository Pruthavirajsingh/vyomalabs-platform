"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MOCK_DISCOVER_ITEMS } from "@/lib/mock-data";
import { Compass, TrendUp, Sparkle, Clock, Globe, ArrowRight, BookmarkSimple } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DiscoverPage() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="section-kicker text-[10px]">Curated Intelligence Feed</div>
              <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
                Discover & Trending Geopolitics
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">Updated live</span>
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {["All", "Indo-Pacific", "Energy & Finance", "Cyber & Tech", "Supply Chain"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer",
                  selectedFilter === cat
                    ? "bg-primary text-primary-foreground font-medium shadow-xs"
                    : "bg-secondary text-muted-foreground hover:text-foreground border border-border/60"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story */}
        <div className="p-6 rounded-2xl surface border border-border/80 space-y-4 relative overflow-hidden group">
          <div className="flex items-center justify-between text-xs font-mono text-primary">
            <span className="flex items-center gap-1.5 font-medium">
              <TrendUp className="size-3.5" weight="duotone" />
              Top Intelligence Briefing
            </span>
            <span>Trending Score: 98/100</span>
          </div>

          <h3 className="font-heading font-medium text-2xl text-foreground group-hover:text-primary transition-colors max-w-2xl">
            {MOCK_DISCOVER_ITEMS[0].title}
          </h3>

          <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
            {MOCK_DISCOVER_ITEMS[0].summary}
          </p>

          <div className="pt-3 border-t border-border/60 flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
              <span>{MOCK_DISCOVER_ITEMS[0].region}</span>
              <span>•</span>
              <span>{MOCK_DISCOVER_ITEMS[0].readTime}</span>
            </div>
            <Button
              onClick={() => router.push("/app/chat")}
              size="sm"
              className="text-xs gap-1.5 font-medium"
            >
              <span>Analyze in Chat</span>
              <ArrowRight className="size-3.5" weight="duotone" />
            </Button>
          </div>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_DISCOVER_ITEMS.slice(1).map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl surface border border-border/80 space-y-3 flex flex-col justify-between group cursor-pointer"
              onClick={() => router.push("/app/chat")}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h4 className="font-heading font-medium text-base text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{item.summary}</p>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>{item.sourcesCount} Verified Sources</span>
                <span className="text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform font-medium">
                  <span>Deep Dive</span>
                  <ArrowRight className="size-3" weight="duotone" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
