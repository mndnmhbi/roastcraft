import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import CafeCard from "@/components/cafe-card";
import FeatureCard from "@/components/feature-card";

import { cafes, cafeFeatures } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Neighborhood Cafés | RoastCraft",
  description:
    "Visit RoastCraft neighborhood cafés for specialty coffee, fresh espresso, and slow mornings.",
};

export default function CafesPage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        image="/cafes.jpg"
        eyebrow="VISIT US"
        title={"Warm Spaces,\nSlow Mornings"}
        subtitle="Visit our neighborhood cafés for freshly pulled espresso, pour-overs, and calm conversation."
      />

      {/* Cafe Locations Section */}
      <section className="mx-auto w-full max-w-[840px] px-5 pb-12 pt-14">
        <SectionHeading
          eyebrow="LOCATIONS"
          title="Three Neighborhood Cafés"
          description="Designed with natural oak, quiet acoustics, and dedicated slow-bar counters for unhurried coffee."
        />

        {/* Cafe Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cafes.map((cafe) => (
            <CafeCard key={cafe.name} {...cafe} />
          ))}
        </div>
      </section>

      {/* Signature Drinks Section */}
      <section className="mx-auto w-full max-w-[840px] px-5 pb-14">
        <SectionHeading eyebrow="BEHIND THE BAR" title="Signature Drinks" />

        {/* Drink Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cafeFeatures.map((feature) => (
            <FeatureCard key={feature.number} {...feature} />
          ))}
        </div>
      </section>
    </>
  );
}
