"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MagnifyingGlass, Sparkle, User, Lightning, List, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CommandPalette } from "@/components/app/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/app/chat": { title: "Intelligence Chat", subtitle: "Strategic Q&A & Analysis" },
  "/app/discover": { title: "Discover & Trends", subtitle: "Breaking Geopolitical Feed & Insights" },
  "/app/research": { title: "Research Workbench", subtitle: "Deep Intelligence & Source Analysis" },
  "/app/daily-brief": { title: "Daily Brief", subtitle: "Overnight Geopolitical Briefing" },
  "/app/compare": { title: "Compare Perspectives", subtitle: "Multi-Country Strategic Matrix" },
  "/app/situation-room": { title: "Situation Room", subtitle: "Ongoing Crisis & Event Tracker" },
  "/app/simulation": { title: "Living Simulation", subtitle: "Scenario Branching & Forecasting" },
  "/app/countries": { title: "Country Knowledge Hub", subtitle: "Profiles & Strategic Doctrines" },
  "/app/estimates": { title: "Intelligence Estimates", subtitle: "Risk Analysis & Hypotheses" },
  "/app/collections": { title: "Library & Collections", subtitle: "Saved Threads & Dossiers" },
  "/app/settings": { title: "Account & Settings", subtitle: "Tiers, Allowances & Preferences" },
};

export function AppHeader({ onToggleMobileSidebar }: { onToggleMobileSidebar?: () => void }) {
  const pathname = usePathname();
  const pageInfo = PAGE_TITLES[pathname] || { title: "Vyoma Labs", subtitle: "AIML Platform" };

  const [aiMode, setAiMode] = useState<"Auto" | "Pro">("Auto");
  const [dailyPreviewCount] = useState(3);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [modKey, setModKey] = useState("Ctrl");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isMac = navigator.platform.toUpperCase().includes("MAC") || navigator.userAgent.includes("Mac");
      setModKey(isMac ? "⌘" : "Ctrl");
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="h-14 px-4 sm:px-6 flex items-center justify-between bg-background border-b border-border shrink-0 select-none z-20">
        {/* Mobile Menu Trigger & Title / Breadcrumb */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleMobileSidebar}
            className="md:hidden text-muted-foreground hover:text-foreground shrink-0"
            title="Toggle mobile menu"
          >
            <List className="size-5" weight="duotone" />
          </Button>

          <div className="flex items-baseline gap-2.5 truncate">
            <h1 className="font-heading font-medium text-base text-foreground tracking-tight truncate">
              {pageInfo.title}
            </h1>
            <span className="text-xs text-muted-foreground hidden lg:inline-block font-sans font-normal border-l border-border/60 pl-2.5 truncate">
              {pageInfo.subtitle}
            </span>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Daily Preview Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/80 border border-border text-[11px] font-sans text-muted-foreground">
            <Lightning className="size-3.5 text-primary" weight="duotone" />
            <span>Daily Paid Preview:</span>
            <span className="text-foreground font-medium">{dailyPreviewCount}/3 remaining</span>
          </div>

          {/* Minimal Mode Switcher (Auto vs Pro) */}
          <div className="flex items-center p-0.5 rounded-lg bg-secondary border border-border/80">
            <button
              onClick={() => setAiMode("Auto")}
              className={cn(
                "px-2 sm:px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer",
                aiMode === "Auto"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>Auto</span>
              <span className="text-[9px] font-sans text-muted-foreground hidden sm:inline">Free</span>
            </button>
            <button
              onClick={() => setAiMode("Pro")}
              className={cn(
                "px-2 sm:px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer",
                aiMode === "Pro"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Sparkle className="size-3" weight="duotone" />
              <span>Pro</span>
            </button>
          </div>

          {/* Quick Command Trigger */}
          <button
            onClick={() => setIsCommandOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all cursor-pointer"
          >
            <MagnifyingGlass className="size-3.5" weight="duotone" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="px-1 py-0.5 text-[9px] font-mono rounded bg-background border border-border/80">{modKey}+K</kbd>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Auth / Profile Link */}
          <Link href="/auth/login">
            <Button variant="ghost" size="sm" className="h-8 px-2 sm:px-3 gap-1.5 text-xs font-medium">
              <User className="size-3.5 text-muted-foreground" weight="duotone" />
              <span className="hidden sm:inline">Sign In</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Quick Search Command Palette Modal */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  );
}
