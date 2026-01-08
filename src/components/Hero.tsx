import { ReactNode } from "react";
import { RetroGrid } from "@/components/ui/retro-grid";

type HeroProps = {
  children?: ReactNode;
};

export default function Hero({ children }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <RetroGrid className="absolute inset-0 -z-10 opacity-30" />

      <div className="text-center max-w-3xl px-4">
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
          Discover Anime Instantly,{" "}
          <span className="text-gray-400">Just Type</span>
        </h1>

        {children}
      </div>
    </section>
  );
}
