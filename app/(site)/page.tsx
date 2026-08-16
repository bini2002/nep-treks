import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { WhyTrekWithUs } from "@/components/sections/WhyTrekWithUs";
import { FeaturedDestinations } from "@/components/sections/FeaturedDestinations";
import { FeaturedPackages } from "@/components/sections/FeaturedPackages";
import { StatsBar } from "@/components/sections/StatsBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { NewsletterCTA } from "@/components/sections/NewsletterCTA";
import { getDestinations, getFeaturedDestinations } from "@/lib/queries/destinations";
import { getFeaturedPackages } from "@/lib/queries/packages";
import { getTestimonials } from "@/lib/queries/testimonials";

// Content is admin-editable via Supabase, so render fresh on every request
// rather than caching a static build.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guided Himalayan Trekking in Nepal",
};

export default async function HomePage() {
  const [allDestinations, featuredDestinations, featuredPackages, testimonials] =
    await Promise.all([
      getDestinations(),
      getFeaturedDestinations(8),
      getFeaturedPackages(3),
      getTestimonials(6),
    ]);

  const regions = Array.from(new Set(allDestinations.map((d) => d.region))).sort();

  return (
    <>
      <Hero regions={regions} />
      <WhyTrekWithUs />
      <FeaturedDestinations destinations={featuredDestinations} />
      <FeaturedPackages packages={featuredPackages} />
      <StatsBar />
      <Testimonials testimonials={testimonials} />
      <NewsletterCTA />
    </>
  );
}
