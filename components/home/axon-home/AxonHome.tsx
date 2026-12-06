import { HomeHero } from "./hero/components/HomeHero";
import { CapabilityMarquee } from "./sections/marquee/components/CapabilityMarquee";
import { QuickstartSection } from "./sections/quickstart/components/QuickstartSection";
import { StatsSection } from "./sections/stats/components/StatsSection";
import { ExploreSection } from "./sections/explore/components/ExploreSection";
import { QuoteSection } from "./sections/quote/components/QuoteSection";
import { TerminalSection } from "./sections/terminal/components/TerminalSection";
import { ReferenceSection } from "./sections/reference/components/ReferenceSection";
import { HomeFooter } from "./footer/components/HomeFooter";

export function AxonHome() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-[#fcfdff]">
      <HomeHero />
      <CapabilityMarquee />
      <QuickstartSection />
      <StatsSection />
      <ExploreSection />
      <QuoteSection />
      <TerminalSection />
      <ReferenceSection />
      <HomeFooter />
    </main>
  );
}
