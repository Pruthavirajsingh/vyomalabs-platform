"use client";

import React, { useState } from "react";
import { MOCK_COUNTRIES, CountryProfile } from "@/lib/mock-data";
import { MagnifyingGlass, CaretRight, ArrowRight, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CountriesPage() {
  const [selectedCountry, setSelectedCountry] = useState<CountryProfile>(MOCK_COUNTRIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const filteredCountries = MOCK_COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectCountry = (c: CountryProfile) => {
    setSelectedCountry(c);
    setMobileDrawerOpen(true);
  };

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] overflow-hidden bg-background">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="section-kicker text-[10px]">Strategic Geopolitics</div>
              <h2 className="font-heading text-2xl font-medium text-foreground tracking-tight">
                Country Knowledge Hub
              </h2>
            </div>
            <div className="relative max-w-xs w-full">
              <MagnifyingGlass className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" weight="duotone" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or region..."
                className="w-full h-8 pl-8 pr-3 rounded-lg bg-background border border-border/80 text-xs text-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCountries.map((c) => (
            <div
              key={c.id}
              onClick={() => handleSelectCountry(c)}
              className={cn(
                "p-5 rounded-2xl surface border transition-all cursor-pointer space-y-3 flex flex-col justify-between group",
                selectedCountry.id === c.id ? "border-primary shadow-xs" : "border-border/80 hover:border-primary/40"
              )}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{c.flag}</span>
                    <h3 className="font-heading font-medium text-base text-foreground group-hover:text-primary transition-colors">
                      {c.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-sans text-muted-foreground px-2 py-0.5 rounded bg-secondary">
                    {c.region}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {c.recentStance}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-sans text-muted-foreground">
                <span>Alliances: {c.keyAlliances.slice(0, 3).join(", ")}</span>
                <span className="text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform font-medium">
                  <span>Profile</span>
                  <CaretRight className="size-3" weight="duotone" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setMobileDrawerOpen(false)}
        />
      )}

      {/* Side Country Profile Drawer (Desktop static, Mobile slide-over) */}
      <aside
        className={cn(
          "bg-background p-6 space-y-6 overflow-y-auto z-50 transition-transform duration-300 lg:translate-x-0 lg:static lg:z-10 lg:w-96 lg:block border-l border-border/80 shadow-xl",
          mobileDrawerOpen
            ? "fixed inset-y-0 right-0 w-full sm:w-96 translate-x-0"
            : "fixed inset-y-0 right-0 w-full sm:w-96 translate-x-full lg:translate-x-0 hidden lg:block"
        )}
      >
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{selectedCountry.flag}</span>
            <div>
              <h3 className="font-heading font-medium text-lg text-foreground">{selectedCountry.name}</h3>
              <p className="text-[10px] font-sans text-muted-foreground">{selectedCountry.capital} • {selectedCountry.region}</p>
            </div>
          </div>
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="lg:hidden p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" weight="duotone" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-secondary/80 border border-border space-y-1.5">
            <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Strategic Doctrine & Stance</div>
            <p className="text-xs text-foreground leading-relaxed">{selectedCountry.recentStance}</p>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Core Strategic Interests</div>
            <ul className="space-y-1.5">
              {selectedCountry.strategicInterests.map((interest, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-sans font-medium uppercase tracking-widest text-muted-foreground">Economic & Energy Dependencies</div>
            <ul className="space-y-1">
              {selectedCountry.economicDependencies?.map((dep, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <span className="text-amber-500 font-mono text-[10px]">•</span>
                  <span>{dep}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-border/60 flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">Risk Tolerance: {selectedCountry.riskTolerance}</span>
            <Button size="sm" className="text-xs gap-1.5 font-medium" onClick={() => window.location.href = "/app/chat"}>
              <span>Set Chat Lens</span>
              <ArrowRight className="size-3" weight="duotone" />
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
