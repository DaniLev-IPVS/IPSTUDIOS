import type { Metadata } from "next";
import HeroStage from "@/components/HeroStage";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Main() {
  return (
    <main className="relative text-cream">
      <HeroStage />
    </main>
  );
}
