"use client";

import { useReducedMotion } from "framer-motion";
import { SectionHeader } from "../../../shared/components/SectionHeader";
import { FeatureCard } from "../../../shared/components/FeatureCard";
import { EXPLORE_LINKS } from "../model/exploreLinks";

export function ExploreSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Explore the platform"
          title="Built for the whole development loop."
          description="Detailed guides for every part of Axon, with real workflows and the reasoning behind them."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EXPLORE_LINKS.map((item, index) => (
            <FeatureCard
              key={item.href}
              item={item}
              index={index}
              reduceMotion={Boolean(reduceMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
