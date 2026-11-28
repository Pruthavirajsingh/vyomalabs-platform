"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MOCK_COLLECTIONS } from "@/lib/mock-data";
import { FolderSimpleStar, Plus, Tag, MagnifyingGlass, ArrowRight, Trash } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CollectionsPage() {
  const router = useRouter();
  const [collections, setCollections] = useState(MOCK_COLLECTIONS);
  const [filterType, setFilterType] = useState("All");

  const filtered = collections.filter(
    (c) => filterType === "All" || c.type === filterType
  );

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <div className="section-kicker text-[10px]">Saved Workspaces</div>
            <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
              Library & Collections
            </h2>
          </div>
          <Button size="sm" className="text-xs gap-1.5 font-medium" onClick={() => router.push("/app/chat")}>
            <Plus className="size-3.5" weight="bold" />
            <span>New Collection</span>
          </Button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5">
          {["All", "Thread", "Dossier", "Country Brief", "Estimate"].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer",
                filterType === t
                  ? "bg-primary text-primary-foreground font-medium shadow-xs"
                  : "bg-secondary text-muted-foreground hover:text-foreground border border-border/60"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => router.push("/app/chat")}
              className="p-5 rounded-2xl surface border border-border/80 space-y-3 flex flex-col justify-between cursor-pointer group hover:border-primary/40 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-secondary border border-border font-medium text-foreground">
                    {item.type}
                  </span>
                  <span>{item.updatedAt}</span>
                </div>

                <h3 className="font-heading font-medium text-base text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>{item.itemCount} Saved Items</span>
                <span className="text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform font-medium">
                  <span>Open Space</span>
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
