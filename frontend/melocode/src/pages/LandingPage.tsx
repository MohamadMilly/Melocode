import { LandingFeatures } from "../components/landing/LandingFeatures";
import { LandingFooter } from "../components/landing/LandingFooter";
import { LandingHero } from "../components/landing/LandingHero";
import { LandingNav } from "../components/landing/LandingNav";
import { LandingPhilosophy } from "../components/landing/LandingPhilosophy";

export function LandingPage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden text-[var(--gray-12)]">
      <LandingNav />
      <div className="mx-auto w-[min(1120px,calc(100%-2rem))] max-sm:w-[calc(100%-1.25rem)]">
        <LandingHero />
        <LandingPhilosophy />
        <LandingFeatures />
      </div>
      <LandingFooter />
    </main>
  );
}
