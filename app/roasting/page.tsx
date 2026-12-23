
import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import ProcessStep from "@/components/process-step";
import StatsBar from "@/components/stats-bar";

import {
  roastingSteps,
  roastingStats,
} from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Roasting Process | RoastCraft",
  description:
    "Discover how RoastCraft transforms carefully sourced green beans into exceptional coffee.",
};

export default function RoastingPage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        image="/roasting.jpg"
        eyebrow="OUR CRAFT"
        title={"Small-Batch\nPrecision"}
        subtitle="Every drum roast is profiled by hand to bring out each origin's natural aroma and depth."
      />

      {/* Roasting Process Section */}
      <section className="mx-auto w-full max-w-[840px] px-5 pb-5 pt-14">

        <SectionHeading
          eyebrow="THE PROCESS"
          title="From Green Bean to Cup"
          description="Each origin demands its own heat curve, airflow balance, and rest window before it hits your grinder."
        />

        {/* Process Steps */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {roastingSteps.map((step) => (
            <ProcessStep
              key={step.number}
              {...step}
            />
          ))}
        </div>

      </section>

      {/* Statistics Section */}
      <div className="mx-auto w-full max-w-[840px] px-5 pb-14 pt-8">
        <StatsBar stats={roastingStats} />
      </div>
    </>
  );
}
