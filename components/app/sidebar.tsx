"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChatTeardropText,
  Compass,
  Globe,
  Newspaper,
  Scales,
  ShieldWarning,
  TreeStructure,
  Buildings,
  Table,
  FolderSimpleStar,
  Gear,
  SidebarSimple,
  Plus,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAVIGATION_ITEMS = [
  { name: "Intelligence Chat", href: "/app/chat", icon: ChatTeardropText, badge: null },
  { name: "Discover & Trends", href: "/app/discover", icon: Compass, badge: "New" },
  { name: "Research Workbench", href: "/app/research", icon: Globe, badge: null },
  { name: "Daily Brief", href: "/app/daily-brief", icon: Newspaper, badge: "Daily" },
  { name: "Compare Perspectives", href: "/app/compare", icon: Scales, badge: null },
  { name: "Situation Room", href: "/app/situation-room", icon: ShieldWarning, badge: "Live" },
  { name: "Living Simulation", href: "/app/simulation", icon: TreeStructure, badge: "Beta" },
  { name: "Country Knowledge", href: "/app/countries", icon: Buildings, badge: "15+" },
  { name: "Intelligence Estimates", href: "/app/estimates", icon: Table, badge: null },
  { name: "Library & Collections", href: "/app/collections", icon: FolderSimpleStar, badge: null },
];

const MOCK_HISTORY = [
  { id: "1", title: "India-Middle East Corridor Bottlenecks", time: "10m ago" },
  { id: "2", title: "Quad Maritime Surveillance in IO", time: "2h ago" },
  { id: "3", title: "Semiconductor Supply Chain Assessment", time: "Yesterday" },
];

interface AppSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function AppSidebar({ mobileOpen = false, onCloseMobile }: AppSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [userTier, setUserTier] = useState<"Free" | "Pro">("Free");

  // Automatically close mobile drawer when route changes
  useEffect(() => {
    if (onCloseMobile) onCloseMobile();
  }, [pathname]);

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <div className="flex flex-col h-full bg-background border-r border-border/80 select-none">
        {/* Top Header / Logo */}
        {!isCollapsed ? (
          <div className="flex items-center justify-between h-14 px-3.5 border-b border-border/60">
            <Link href="/" className="flex items-center overflow-hidden">
              <img
                src="/vyoma labs_blue_transparent_logo.webp"
                alt="Vyoma Labs"
                className="h-7 w-auto object-contain"
              />
            </Link>
            {isMobile ? (
              <button
                onClick={onCloseMobile}
                className="size-7 rounded-md hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
              >
                <X className="size-4" weight="duotone" />
              </button>
            ) : (
              <button
                onClick={() => setCollapsed(true)}
                className="size-7 rounded-md hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
                title="Collapse sidebar"
              >
                <SidebarSimple className="size-4" weight="duotone" />
              </button>
            )}
          </div>
        ) : (
          /* Collapsed Header: Show logo icon by default, reveal SidebarSimple icon on hover */
          <div className="flex items-center justify-center h-14 border-b border-border/60">
            <button
              onClick={() => setCollapsed(false)}
              className="group relative size-8 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer"
              title="Expand sidebar"
            >
              {/* Default logo image badge */}
              <div className="size-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:hidden transition-all shrink-0 p-1">
                <img
                  src="/vyoma labs_blue_transparent_logo.webp"
                  alt="Vyoma Labs"
                  className="size-5 object-contain"
                />
              </div>

              {/* Hover sidebar icon */}
              <div className="hidden group-hover:flex size-7 items-center justify-center text-primary transition-all shrink-0">
                <SidebarSimple className="size-4" weight="duotone" />
              </div>
            </button>
          </div>
        )}

        {/* New Analysis Action */}
        <div className="p-3">
          <Link href="/app/chat">
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start gap-2 h-9 text-xs font-medium border-border/80 hover:border-primary/40 transition-all",
                isCollapsed && "justify-center px-0"
              )}
            >
              <Plus className="size-4 text-primary shrink-0" weight="bold" />
              {!isCollapsed && <span>New Analysis</span>}
            </Button>
          </Link>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-2 py-1 space-y-1">
          <div className={cn("px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground/70", isCollapsed && "sr-only")}>
            Surfaces
          </div>
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all group relative",
                  isActive
                    ? "bg-secondary text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  isCollapsed && "justify-center px-0"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon className={cn("size-4 shrink-0 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} weight="duotone" />
                {!isCollapsed && (
                  <span className="truncate flex-1 text-[11px]">{item.name}</span>
                )}
                {!isCollapsed && item.badge && (
                  <span className="text-[9px] font-sans font-medium px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 shrink-0">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* History Section */}
          {!isCollapsed && (
            <div className="pt-3 space-y-1">
              <div className="px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground/70">
                Recent Threads
              </div>
              {MOCK_HISTORY.map((hist) => (
                <Link
                  key={hist.id}
                  href={`/app/chat?id=${hist.id}`}
                  className="flex items-center justify-between px-2.5 py-1 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all truncate group"
                >
                  <span className="truncate text-[11px]">{hist.title}</span>
                  <span className="text-[9px] font-mono text-muted-foreground/60 shrink-0">{hist.time}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* User Tier & Footer Card */}
        <div className="p-2 border-t border-border/60 bg-muted/20">
          {!isCollapsed ? (
            <div className="p-2 rounded-lg bg-background border border-border/60 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                    D
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-foreground leading-tight">Deepa</span>
                    <span className="text-[10px] font-sans text-muted-foreground">{userTier} Account</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setUserTier(userTier === "Free" ? "Pro" : "Free")}
                  title="Toggle simulated user tier"
                >
                  <Sparkle className="size-3 text-primary" weight="duotone" />
                </Button>
              </div>
              <div className="flex items-center justify-between pt-1 text-[10px] text-muted-foreground border-t border-border/40">
                <span>{userTier === "Free" ? "3/3 Daily Pro Preview" : "Pro Unlocked"}</span>
                <Link href="/app/settings" className="hover:text-foreground flex items-center gap-1">
                  <Gear className="size-3" weight="duotone" />
                  <span>Settings</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 py-1">
              <Link href="/app/settings" className="size-7 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground">
                <Gear className="size-4" weight="duotone" />
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col h-dvh transition-all duration-300 z-30 shrink-0",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Backdrop Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-xs transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Mobile Slide-Out Drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 w-72 z-50 md:hidden transition-transform duration-300 ease-in-out shadow-2xl",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent isMobile />
      </aside>
    </>
  );
}
