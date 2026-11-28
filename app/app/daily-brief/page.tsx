"use client";

import React, { useState } from "react";
import { MOCK_DAILY_BRIEFS } from "@/lib/mock-data";
import { Calendar, Funnel, ShareNetwork, BookmarkSimple, Check, ArrowSquareOut, ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TOPIC_FILTERS = ["All Topics", "Indo-Pacific", "Maritime Security", "Trade Corridors", "Energy Markets"];

export default function DailyBriefPage() {
  const [activeBrief, setActiveBrief] = useState(MOCK_DAILY_BRIEFS[0]);
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Brief Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-8">
        <div className="max-w-3xl mx-auto space-y-8 w-full">
          {/* Brief Header */}
          <div className="space-y-4 border-b border-border/80 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-sans text-primary">
                <Calendar className="size-3.5" weight="duotone" />
                <span className="font-mono">{activeBrief.date}</span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 font-medium">{activeBrief.region}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon-xs"
                  onClick={() => setIsSaved(!isSaved)}
                  title="Bookmark Brief"
                >
                  <BookmarkSimple className={cn("size-3.5", isSaved && "fill-primary text-primary")} weight="duotone" />
                </Button>
                <Button variant="outline" size="icon-xs" title="Share Brief">
                  <ShareNetwork className="size-3.5" weight="duotone" />
                </Button>
              </div>
            </div>

            <h1 className="font-heading font-medium text-2xl sm:text-4xl text-foreground tracking-tight leading-tight">
              {activeBrief.title}
            </h1>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1">
              {TOPIC_FILTERS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-xs font-sans transition-all whitespace-nowrap cursor-pointer shrink-0",
                    selectedTopic === topic
                      ? "bg-primary/15 text-primary border border-primary/30 font-medium"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Three Key Columns/Sections */}
          <div className="space-y-8">
            {/* 1. What Happened */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-primary font-medium">
                <span className="size-2 rounded-full bg-primary" />
                <span>1. What Happened</span>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl surface border border-border/80 text-xs sm:text-sm text-foreground leading-relaxed">
                {activeBrief.whatHappened}
              </div>
            </section>

            {/* 2. Why It Matters */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-amber-600 dark:text-amber-400 font-medium">
                <span className="size-2 rounded-full bg-amber-500" />
                <span>2. Why It Matters</span>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm text-foreground leading-relaxed">
                {activeBrief.whyItMatters}
              </div>
            </section>

            {/* 3. What to Watch Next */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="size-2 rounded-full bg-emerald-500" />
                <span>3. What to Watch Next</span>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl surface border border-border/80 space-y-3">
                {activeBrief.whatToWatchNext.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-foreground">
                    <span className="text-primary font-mono font-medium shrink-0">0{idx + 1}.</span>
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Sources & Verified Feeds */}
            <section className="pt-4 border-t border-border/60 space-y-3">
              <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">
                Verified Intelligence Inputs ({activeBrief.sources.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeBrief.sources.map((src, idx) => (
                  <div key={idx} className="p-3 rounded-xl surface text-xs space-y-1">
                    <div className="font-medium text-foreground truncate">{src.title}</div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{src.source}</span>
                      <span className="font-mono">{src.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Past Briefs Sidebar (Desktop) */}
      <aside className="w-72 border-l border-border/80 bg-muted/20 p-4 space-y-4 overflow-y-auto hidden lg:block select-none">
        <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest">
          Brief Archive
        </div>
        <div className="space-y-2">
          {MOCK_DAILY_BRIEFS.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBrief(b)}
              className={cn(
                "w-full text-left p-3 rounded-xl border transition-all cursor-pointer space-y-1",
                activeBrief.id === b.id
                  ? "bg-background border-primary/40 shadow-xs"
                  : "hover:bg-background/60 border-transparent text-muted-foreground"
              )}
            >
              <div className="text-[10px] font-mono text-primary font-medium">{b.date}</div>
              <div className="text-xs font-medium text-foreground line-clamp-2">{b.title}</div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
