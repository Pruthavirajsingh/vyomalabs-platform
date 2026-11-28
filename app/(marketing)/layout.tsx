import type { ReactNode } from "react";
import { LandingWrapper } from "@/components/landing/landing-wrapper";
import { Navbar } from "@/components/landing/sections/navbar";
import { Footer } from "@/components/landing/sections/footer";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <LandingWrapper>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </LandingWrapper>
  );
}
