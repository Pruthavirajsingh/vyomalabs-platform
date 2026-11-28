"use client";
import Link from "next/link";

import { VyomaProductIcon } from "@/components/icons/vyoma-product-icon";
import { SPECIALIST_DASHBOARDS } from "@/lib/dashboard-catalog";

export function DashboardChooser({ suggested }: { suggested: string }) {
  const workspaceSuggested =
    /^\/dashboard\/(home|chat|documents|code|voice)$/.test(suggested);
  const options = [
    {
      id: "workspace",
      name: "Vyoma Workspace",
      href: workspaceSuggested ? suggested : "/dashboard/home",
    },
    ...SPECIALIST_DASHBOARDS.map((item) => ({
      id: item.id,
      name: item.name,
      href: `/dashboard/${item.id}`,
    })),
  ];
  return (
    <div className="dashboard-choice-page">
      <main className="dashboard-choice-main" id="main-content">
        <h1>Where would you like to begin?</h1>
        <p className="dashboard-choice-intro">
          Choose a workspace for the work you have in mind.
          <br />
          You can switch dashboards at any time.
        </p>
        <div
          className="dashboard-choice-grid"
          role="group"
          aria-label="Choose your dashboard"
        >
          {options.map((item) => (
            <Link
              href={item.href}
              key={item.id}
              className="dashboard-choice-card"
            >
              {item.id === "workspace" ? (
                <span
                  className="dashboard-choice-product-icons"
                  aria-hidden="true"
                >
                  {(["chat", "documents", "code", "voice"] as const).map(
                    (name) => (
                      <VyomaProductIcon key={name} name={name} size={32} />
                    ),
                  )}
                </span>
              ) : (
                <VyomaProductIcon
                  name={
                    item.id as
                      "scraper" | "sentinel" | "predict" | "indic-lm" | "geo"
                  }
                  size={52}
                />
              )}
              <span className="dashboard-choice-name">{item.name}</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
