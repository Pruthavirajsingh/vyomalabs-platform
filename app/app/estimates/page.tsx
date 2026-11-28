"use client";

import React, { useState } from "react";
import { MOCK_ESTIMATES } from "@/lib/mock-data";
import { Table, ShieldCheck, WarningCircle, Sparkle, ShareNetwork, BookmarkSimple } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EstimatesPage() {
  const [activeEstimate, setActiveEstimate] = useState(MOCK_ESTIMATES[0]);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="space-y-2 border-b border-border/80 pb-4">
          <div className="flex items-center justify-between">
            <div className="section-kicker text-[10px]">Strategic Foresight Report</div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">
              <ShieldCheck className="size-4" weight="duotone" />
              <span>{activeEstimate.confidenceRating} Confidence</span>
            </div>
          </div>
          <h2 className="font-heading font-medium text-2xl sm:text-3xl text-foreground tracking-tight">
            {activeEstimate.title}
          </h2>
          <div className="text-xs font-mono text-muted-foreground">Focus Window: {activeEstimate.timeframe}</div>
        </div>

        {/* Executive Summary */}
        <div className="p-5 rounded-2xl surface border border-border/80 space-y-2">
          <div className="text-[10px] font-mono uppercase text-muted-foreground">Executive Assessment</div>
          <p className="text-sm text-foreground leading-relaxed font-sans">{activeEstimate.summary}</p>
        </div>

        {/* Key Drivers & Alternative Hypotheses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Drivers */}
          <div className="p-5 rounded-2xl surface border border-border/80 space-y-3">
            <div className="text-xs font-mono font-medium text-primary uppercase tracking-widest flex items-center gap-1.5">
              <Sparkle className="size-3.5" weight="duotone" />
              <span>Key Analytical Drivers</span>
            </div>
            <ul className="space-y-2">
              {activeEstimate.keyDrivers.map((driver, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>{driver}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Alternative Hypotheses */}
          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-3">
            <div className="text-xs font-mono font-medium text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <WarningCircle className="size-3.5" weight="duotone" />
              <span>Alternative Hypotheses & Wildcards</span>
            </div>
            <ul className="space-y-2">
              {activeEstimate.alternativeHypotheses.map((hypo, idx) => (
                <li key={idx} className="text-xs text-foreground flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                  <span>{hypo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
