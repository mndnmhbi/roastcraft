import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import OriginCard from "@/components/origin-card";
import QuoteBanner from "@/components/quote-banner";

import { origins } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Single-Origin Beans | RoastCraft",
  description:
    "Explore our carefully selected single-origin specialty coffee beans.",
};

export default function BeansPage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        image="/beans.jpg"
        eyebrow="CURRENT HARVEST"
        title={"Single-Origin\nHarvests"}
        subtitle="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
      />

      {/* Coffee Origins Section */}
      <section className="mx-auto w-full max-w-[840px] px-5 pb-5 pt-14">
        <SectionHeading
          eyebrow="SEASONAL LINEUP"
          title="Our Current Coffee Lots"
          description="Whole bean 340g bags, roasted to order every week and stamped with origin details."
        />

        {/* Origin Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {origins.map((origin) => (
            <OriginCard key={origin.name} {...origin} />
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <QuoteBanner
        quote="Every lot is single-farm traceable, blind-cupped on arrival, and roasted to highlight its natural sweetness."
        author="DIRECT-TRADE SOURCING STANDARD"
      />
    </>
  );
}
