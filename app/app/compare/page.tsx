"use client";

import React, { useState } from "react";
import { MOCK_COUNTRIES, MOCK_COMPARISON } from "@/lib/mock-data";
import { Scales, Check, X, ShieldWarning, Sparkle, ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ComparePage() {
  const [selectedCountryIds, setSelectedCountryIds] = useState<string[]>(["IND", "USA"]);
  const [issueText, setIssueText] = useState(MOCK_COMPARISON.issue);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const toggleCountry = (id: string) => {
    if (selectedCountryIds.includes(id)) {
      if (selectedCountryIds.length > 2) {
        setSelectedCountryIds(selectedCountryIds.filter((c) => c !== id));
      }
    } else {
      if (selectedCountryIds.length < 4) {
        setSelectedCountryIds([...selectedCountryIds, id]);
      }
    }
  };

  const selectedCountries = MOCK_COUNTRIES.filter((c) => selectedCountryIds.includes(c.id));

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header & Controls */}
        <div className="space-y-4">
          <div>
            <div className="section-kicker text-[10px]">Strategic Cross-Analysis</div>
            <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
              Compare Perspectives Matrix
            </h2>
            <p className="text-xs text-muted-foreground">
              Select 2 to 4 countries to analyze how their geopolitical interests and strategic constraints align or diverge.
            </p>
          </div>

          {/* Country Selection Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono text-muted-foreground mr-1">Select Lens:</span>
            {MOCK_COUNTRIES.map((c) => {
              const isSelected = selectedCountryIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggleCountry(c.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-2 cursor-pointer border",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-medium"
                      : "bg-secondary text-foreground border-border/80 hover:border-primary/40"
                  )}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                  {isSelected && <Check className="size-3" weight="duotone" />}
                </button>
              );
            })}
          </div>

          {/* Issue Prompt Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsAnalyzing(true);
              setTimeout(() => setIsAnalyzing(false), 800);
            }}
            className="flex items-center gap-2 p-1.5 rounded-xl bg-background border border-border/80 focus-within:border-primary shadow-xs"
          >
            <input
              type="text"
              value={issueText}
              onChange={(e) => setIssueText(e.target.value)}
              placeholder="Enter geopolitical topic or event to compare..."
              className="flex-1 px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <Button type="submit" size="sm" className="text-xs gap-1.5 font-medium" disabled={isAnalyzing}>
              <Scales className="size-3.5" weight="duotone" />
              <span>{isAnalyzing ? "Comparing..." : "Run Matrix"}</span>
            </Button>
          </form>
        </div>

        {/* Strategic Matrix Table / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {selectedCountries.map((country) => (
            <div
              key={country.id}
              className="p-5 rounded-2xl surface border border-border/80 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{country.flag}</span>
                    <span className="font-heading font-medium text-base text-foreground">{country.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-secondary">
                    {country.region}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground">Strategic Stance</div>
                  <p className="text-xs text-foreground leading-relaxed">{country.recentStance}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground">Primary Objectives</div>
                  <ul className="space-y-1">
                    {country.strategicInterests.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                        <span className="text-primary font-mono text-[10px]">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>Key Alliances:</span>
                <span className="text-foreground font-medium">{country.keyAlliances.join(", ")}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Alignment vs Conflict Summary Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          {/* Key Agreements */}
          <div className="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground font-medium">
              <Check className="size-4 text-foreground" weight="duotone" />
              <span>Areas of Strategic Convergence</span>
            </div>
            <ul className="space-y-2">
              {MOCK_COMPARISON.keyAgreements.map((item, idx) => (
                <li key={idx} className="text-xs text-foreground flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-foreground/60 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Conflicts */}
          <div className="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground font-medium">
              <ShieldWarning className="size-4 text-foreground" weight="duotone" />
              <span>Areas of Strategic Divergence</span>
            </div>
            <ul className="space-y-2">
              {MOCK_COMPARISON.keyConflicts.map((item, idx) => (
                <li key={idx} className="text-xs text-foreground flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-foreground/60 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
