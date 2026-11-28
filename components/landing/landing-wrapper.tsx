"use client";

import React from "react";

export function LandingWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">{children}</div>
  );
}
