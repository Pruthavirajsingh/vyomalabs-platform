import type { Metadata } from "next";
import { Home } from "@/components/landing/sections/home";

export const metadata: Metadata = {
  title: "Vyoma Labs | Artificial intelligence",
  description:
    "Vyoma Labs is an Indian AI company bringing together research, products, and engineering. Explore AI for documents, code, language, and complex information.",
};

export default function HomePage() {
  return <Home />;
}
