"use client";

import React, { useState } from "react";
import { MOCK_SIMULATIONS, SimulationScenario } from "@/lib/mock-data";
import { TreeStructure, LockKey, Sparkle, Play, Question } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SimulationPage() {
  const [activeSimulation, setActiveSimulation] = useState<SimulationScenario>(MOCK_SIMULATIONS[0]);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [userTier] = useState<"Free" | "Pro">("Free");

  const selectedBranch = activeSimulation.branches.find((b) => b.id === selectedBranchId);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Simulation Workbench */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-widest text-primary font-medium">
              <TreeStructure className="size-3.5" weight="duotone" />
              <span>Living Simulation Matrix • Scenario Branching Engine</span>
            </div>
            <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight mt-1">
              {activeSimulation.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-sans text-muted-foreground">Weekly Allowance:</div>
              <div className="text-xs font-sans text-primary font-medium">
                {activeSimulation.weeklyAllowanceUsed}/{activeSimulation.weeklyAllowanceTotal} Used
              </div>
            </div>

            <Button size="sm" className="h-8 text-xs gap-1.5 font-medium">
              <Play className="size-3.5" weight="duotone" />
              <span className="hidden sm:inline">Run New Simulation</span>
              <span className="sm:hidden">Run</span>
            </Button>
          </div>
        </div>

        {/* Mobile Horizontal Dossiers Switcher */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40">
          {MOCK_SIMULATIONS.map((sim) => (
            <button
              key={sim.id}
              onClick={() => {
                setActiveSimulation(sim);
                setSelectedBranchId(null);
              }}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border shrink-0",
                activeSimulation.id === sim.id
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-secondary text-muted-foreground border-border/60 hover:text-foreground"
              )}
            >
              <span>{sim.timeframe}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-background/20">
                {sim.branches.length} Branches
              </span>
            </button>
          ))}
        </div>

        {/* Paid Beta Banner if on Free Tier */}
        {userTier === "Free" && (
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Sparkle className="size-4" weight="duotone" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-foreground">Imaginative Simulations (Pro Feature)</span>
                  <span className="text-[9px] font-sans font-medium px-1.5 py-0.5 rounded bg-primary/20 text-primary">Paid Beta</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Upgrade to Pro to unlock custom multi-year scenario branching, Monte Carlo geopolitical forecasting, and custom doctrine stress-testing.
                </p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="h-8 text-xs font-medium shrink-0 border-primary/30 text-primary hover:bg-primary/10">
              Upgrade to Pro (₹199/mo)
            </Button>
          </div>
        )}

        {/* Initial Condition Box */}
        <div className="p-5 rounded-2xl surface border border-border/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Base Hypothesis & Trigger</span>
            <span className="text-[9px] font-sans font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              Time Horizon: {activeSimulation.timeframe}
            </span>
          </div>
          <p className="text-xs text-foreground leading-relaxed font-sans">{activeSimulation.baseHypothesis}</p>
        </div>

        {/* Decision Branches Grid */}
        <div className="space-y-4">
          <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
            <Question className="size-4 text-primary" weight="duotone" />
            <span>Select Counterfactual Path to Explore ({activeSimulation.branches.length} Branches)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeSimulation.branches.map((branch) => {
              const isSelected = selectedBranchId === branch.id;
              return (
                <div
                  key={branch.id}
                  onClick={() => setSelectedBranchId(isSelected ? null : branch.id)}
                  className={cn(
                    "p-4 rounded-xl border transition-all cursor-pointer space-y-3 flex flex-col justify-between",
                    isSelected
                      ? "bg-background border-primary shadow-xs ring-1 ring-primary/30"
                      : "surface border-border/80 hover:border-primary/40"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans font-medium text-primary">Branch #{branch.id}</span>
                      <span
                        className={cn(
                          "text-[10px] font-sans font-medium px-2 py-0.5 rounded-full border",
                          branch.probability === "High Probability"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : branch.probability === "Moderate Probability"
                            ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                            : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                        )}
                      >
                        {branch.probability}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-foreground">{branch.actionLabel}</div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                      {branch.secondOrderEffects}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border/40 text-[10px] font-sans text-primary flex items-center justify-between">
                    <span>{isSelected ? "Collapse Details" : "View Full Cascade"}</span>
                    <span>{isSelected ? "▲" : "▼"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expanded Branch Impact Deep-Dive */}
        {selectedBranch && (
          <div className="p-5 rounded-2xl surface border border-primary/40 space-y-4 animate-in fade-in-50">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-sans font-medium text-primary uppercase">Deep Cascade Analysis</span>
                <h3 className="text-sm font-medium text-foreground">{selectedBranch.actionLabel}</h3>
              </div>
              <span className="text-xs font-sans text-muted-foreground">Likelihood Assessment</span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-sans font-medium text-muted-foreground uppercase">Second-Order Geopolitical Consequences</div>
              <p className="text-xs text-foreground leading-relaxed">{selectedBranch.secondOrderEffects}</p>
            </div>

            <div className="p-4 rounded-xl bg-background border border-border/80 space-y-2">
              <div className="text-xs font-sans font-medium text-primary uppercase">Strategic Recommendation for Indian Decision-Makers</div>
              <p className="text-xs text-foreground leading-relaxed">{selectedBranch.strategicRecommendation}</p>
            </div>
          </div>
        )}
      </div>

      {/* Side Simulation Drawer (Desktop) */}
      <aside className="w-80 border-l border-border/80 bg-muted/20 p-4 space-y-4 overflow-y-auto hidden lg:block select-none">
        <div className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-widest">
          Available Simulation Dossiers ({MOCK_SIMULATIONS.length})
        </div>
        <div className="space-y-2">
          {MOCK_SIMULATIONS.map((sim) => (
            <button
              key={sim.id}
              onClick={() => {
                setActiveSimulation(sim);
                setSelectedBranchId(null);
              }}
              className={cn(
                "w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-2",
                activeSimulation.id === sim.id
                  ? "bg-background border-primary/40 shadow-xs"
                  : "hover:bg-background/60 border-transparent text-muted-foreground"
              )}
            >
              <div className="flex items-center justify-between text-[10px] font-sans">
                <span className="text-primary font-medium">{sim.timeframe}</span>
                <span className="text-muted-foreground">{sim.branches.length} Branches</span>
              </div>
              <div className="text-xs font-medium text-foreground line-clamp-2">{sim.title}</div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
