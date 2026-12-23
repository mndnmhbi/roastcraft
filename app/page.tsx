import Hero from "@/components/hero";
import StatsBar from "@/components/stats-bar";
import SectionHeading from "@/components/section-heading";
import FeatureCard from "@/components/feature-card";
import QuoteBanner from "@/components/quote-banner";

import { homeStats, homeFeatures } from "@/data/coffee-data";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        image="/home.jpg"
        eyebrow="SMALL-BATCH ROASTERY"
        title={"Crafted Coffee,\nRoasted Daily"}
        subtitle="Small-batch specialty espresso and filter coffee sourced directly from independent farms."
      />

      {/* Statistics Section */}
      <div className="relative -mt-1">
        <StatsBar stats={homeStats} />
      </div>

      {/* Features Section */}
      <section className="mx-auto w-full max-w-[840px] px-5 pb-5 pt-14">
        <SectionHeading
          eyebrow="WHY ROASTCRAFT"
          title="Every Cup Starts With Craft"
          description="We combine transparent farm partnerships with precision drum roasting so every bag tastes extraordinary."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {homeFeatures.map((feature) => (
            <FeatureCard key={feature.number} {...feature} />
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <QuoteBanner
        quote="Great coffee is never rushed — it begins at high altitude, develops inside the drum, and shines in a warm cup."
        author="ROASTCRAFT ROASTERY PHILOSOPHY"
      />
    </>
  );
}
