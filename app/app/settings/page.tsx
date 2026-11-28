"use client";

import React, { useState } from "react";
import { User, ShieldCheck, Sparkle, Lightning, Bell, Check, ArrowUpRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [currentTier, setCurrentTier] = useState<"Free" | "Paid">("Free");
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      <div className="flex-1 max-w-3xl mx-auto p-4 sm:p-8 space-y-8 overflow-y-auto w-full">
        {/* Header */}
        <div className="border-b border-border/80 pb-4">
          <div className="section-kicker text-[10px]">Account & Preferences</div>
          <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
            Settings & Tier Controls
          </h2>
        </div>

        {/* Profile Card */}
        <div className="p-6 rounded-2xl surface border border-border/80 space-y-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-secondary text-foreground font-heading font-medium text-xl flex items-center justify-center border border-border/80">
              D
            </div>
            <div>
              <h3 className="font-heading font-medium text-base text-foreground">Deepa Kumar</h3>
              <p className="text-xs text-muted-foreground">deepa@vyomalabs.ai</p>
            </div>
          </div>
        </div>

        {/* Subscription & Beta Tiers */}
        <div className="space-y-4">
          <div className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-widest">
            Active Beta Subscription Tiers
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Free Tier Card */}
            <div
              className={cn(
                "p-5 rounded-2xl border transition-all space-y-3 relative",
                currentTier === "Free"
                  ? "bg-primary/5 border-primary shadow-xs"
                  : "bg-background border-border/80"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground">Free Tier</span>
                {currentTier === "Free" && (
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-primary/20 text-primary font-medium">
                    Active Plan
                  </span>
                )}
              </div>
              <div className="font-heading text-2xl font-medium text-foreground">₹0</div>
              <ul className="text-xs text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>Auto Mode chat with free models</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>3 daily paid-model preview messages</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>Basic Daily Brief & Country Lens</span>
                </li>
              </ul>
              {currentTier !== "Free" && (
                <Button onClick={() => setCurrentTier("Free")} variant="outline" size="sm" className="w-full text-xs font-medium">
                  Downgrade to Free
                </Button>
              )}
            </div>

            {/* Paid Tier Card */}
            <div
              className={cn(
                "p-5 rounded-2xl border transition-all space-y-3 relative",
                currentTier === "Paid"
                  ? "bg-primary/10 border-primary shadow-xs"
                  : "bg-background border-border/80"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-foreground">Paid Beta Tier</span>
                  <Sparkle className="size-3.5 text-primary" weight="duotone" />
                </div>
                {currentTier === "Paid" && (
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-primary text-primary-foreground font-medium">
                    Active Plan
                  </span>
                )}
              </div>
              <div className="font-heading text-2xl font-medium text-foreground">
                ₹199 <span className="text-xs font-normal text-muted-foreground">/ month</span>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>Full Pro Mode backend model pool</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>3 Imaginative Living Simulations / week</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary shrink-0" weight="duotone" />
                  <span>Priority queue & deeper source search</span>
                </li>
              </ul>
              {currentTier !== "Paid" && (
                <Button onClick={() => setCurrentTier("Paid")} size="sm" className="w-full text-xs gap-1.5 font-medium">
                  <Sparkle className="size-3.5" weight="duotone" />
                  <span>Upgrade to Pro (₹199/mo)</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-4 pt-4 border-t border-border/80">
          <div className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-widest">
            System Preferences
          </div>
          <div className="p-5 rounded-2xl surface border border-border/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-foreground">Default AI Mode</div>
                <div className="text-[11px] text-muted-foreground">Preferred backend routing mode on startup</div>
              </div>
              <span className="text-xs font-mono font-medium text-primary">Auto</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/60">
              <div>
                <div className="text-xs font-medium text-foreground">Daily Brief Notifications</div>
                <div className="text-[11px] text-muted-foreground">Receive overnight intelligence summary updates</div>
              </div>
              <span className="text-xs font-mono text-muted-foreground">Enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
