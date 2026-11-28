"use client";

import React, { useState } from "react";
import { MOCK_SITUATIONS, SituationRoomItem } from "@/lib/mock-data";
import { ShieldWarning, Broadcast, Clock, UserCheck, Warning, CaretRight, Pulse, ListChecks } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SituationRoomPage() {
  const [activeSituation, setActiveSituation] = useState<SituationRoomItem>(MOCK_SITUATIONS[0]);
  const [mobileSelectorOpen, setMobileSelectorOpen] = useState(false);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Situation View */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-widest text-rose-500 font-medium">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-rose-500" />
              </span>
              <span>Live Monitor • Last Updated {activeSituation.lastUpdated}</span>
            </div>
            <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight mt-1">
              {activeSituation.title}
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileSelectorOpen(!mobileSelectorOpen)}
              className="lg:hidden text-xs gap-1.5 font-medium"
            >
              <ListChecks className="size-3.5" weight="duotone" />
              <span>Situations ({MOCK_SITUATIONS.length})</span>
            </Button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-sans text-muted-foreground hidden sm:inline">Escalation Status:</span>
              <span
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-sans font-medium border",
                  activeSituation.escalationLevel === "High" || activeSituation.escalationLevel === "Critical"
                    ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                )}
              >
                {activeSituation.escalationLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Selector Pills */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40">
          {MOCK_SITUATIONS.map((sit) => (
            <button
              key={sit.id}
              onClick={() => setActiveSituation(sit)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border shrink-0",
                activeSituation.id === sit.id
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-secondary text-muted-foreground border-border/60 hover:text-foreground"
              )}
            >
              <span>{sit.region}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                {sit.escalationLevel}
              </span>
            </button>
          ))}
        </div>

        {/* Situation Summary */}
        <div className="p-5 rounded-2xl surface border border-border/80 space-y-2">
          <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Executive Overview</div>
          <p className="text-xs text-foreground leading-relaxed">{activeSituation.summary}</p>
        </div>

        {/* Two Columns: Key Actors & Live Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Actors & Stances */}
          <div className="space-y-4">
            <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
              <UserCheck className="size-4 text-primary" weight="duotone" />
              <span>Key Regional Actors & Positions</span>
            </div>

            <div className="space-y-3">
              {activeSituation.keyActors.map((actor, idx) => (
                <div key={idx} className="p-4 rounded-xl surface border border-border/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground">{actor.name}</span>
                    <span className="text-[10px] font-sans font-medium text-primary px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                      {actor.role}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{actor.stance}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chronological Event Feed */}
          <div className="space-y-4">
            <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
              <Pulse className="size-4 text-primary" weight="duotone" />
              <span>Chronological Event Trace</span>
            </div>

            <div className="relative border-l border-border/80 pl-4 ml-2 space-y-6">
              {activeSituation.timeline.map((evt, idx) => (
                <div key={idx} className="relative space-y-1">
                  <span className="absolute -left-[21px] top-1 size-2 rounded-full bg-primary ring-4 ring-background" />
                  <div className="text-[10px] font-mono text-primary font-medium">{evt.date}</div>
                  <div className="text-xs font-medium text-foreground">{evt.event}</div>
                  <div className="text-[11px] text-muted-foreground">{evt.impact}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active Situations Selector Sidebar (Desktop) */}
      <aside className="w-72 border-l border-border/80 bg-muted/20 p-4 space-y-4 overflow-y-auto hidden lg:block select-none">
        <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest">
          Active Situations ({MOCK_SITUATIONS.length})
        </div>
        <div className="space-y-2">
          {MOCK_SITUATIONS.map((sit) => (
            <button
              key={sit.id}
              onClick={() => setActiveSituation(sit)}
              className={cn(
                "w-full text-left p-3 rounded-xl border transition-all cursor-pointer space-y-1.5",
                activeSituation.id === sit.id
                  ? "bg-background border-primary/40 shadow-xs"
                  : "hover:bg-background/60 border-transparent text-muted-foreground"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans text-primary font-medium">{sit.region}</span>
                <span className="text-[9px] font-sans font-medium px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500">
                  {sit.escalationLevel}
                </span>
              </div>
              <div className="text-xs font-medium text-foreground line-clamp-2">{sit.title}</div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
