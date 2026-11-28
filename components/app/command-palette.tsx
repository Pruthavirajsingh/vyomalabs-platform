"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MagnifyingGlass,
  ChatTeardropText,
  Compass,
  Globe,
  Newspaper,
  Scales,
  ShieldWarning,
  TreeStructure,
  FolderSimpleStar,
  Buildings,
  Table,
  Gear,
  X,
  ArrowRight,
} from "@phosphor-icons/react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const COMMAND_ITEMS = [
  { name: "Intelligence Chat", href: "/app/chat", icon: ChatTeardropText, category: "Surfaces" },
  { name: "Discover & Trends", href: "/app/discover", icon: Compass, category: "Surfaces" },
  { name: "Research Workbench", href: "/app/research", icon: Globe, category: "Surfaces" },
  { name: "Daily Brief", href: "/app/daily-brief", icon: Newspaper, category: "Surfaces" },
  { name: "Compare Perspectives", href: "/app/compare", icon: Scales, category: "Surfaces" },
  { name: "Situation Room", href: "/app/situation-room", icon: ShieldWarning, category: "Surfaces" },
  { name: "Living Simulation", href: "/app/simulation", icon: TreeStructure, category: "Surfaces" },
  { name: "Country Knowledge Hub", href: "/app/countries", icon: Buildings, category: "Surfaces" },
  { name: "Intelligence Estimates", href: "/app/estimates", icon: Table, category: "Surfaces" },
  { name: "Library & Collections", href: "/app/collections", icon: FolderSimpleStar, category: "Surfaces" },
  { name: "Settings & Tiers", href: "/app/settings", icon: Gear, category: "System" },
];

export function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filteredCommands = COMMAND_ITEMS.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden gap-0 rounded-2xl border border-border/80">
        <DialogTitle className="sr-only">Command Palette Quick Search</DialogTitle>

        {/* Search Bar */}
        <div className="flex items-center px-4 py-3 border-b border-border/60 gap-3">
          <MagnifyingGlass className="size-4 text-primary shrink-0" weight="duotone" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, surface, or country query..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
          />
        </div>

        {/* Results List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          <div className="px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Quick Navigation</div>
          {filteredCommands.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => {
                  router.push(item.href);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-foreground hover:bg-secondary transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" weight="duotone" />
                  <span className="font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-sans font-medium text-muted-foreground group-hover:text-foreground">
                  <span>Open</span>
                  <ArrowRight className="size-3" weight="duotone" />
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-4 py-2 bg-muted/40 border-t border-border/40 flex items-center justify-between text-[10px] font-sans font-medium text-muted-foreground">
          <span>Navigate with arrows</span>
          <span>ESC to close</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
