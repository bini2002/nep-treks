import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DestinationFilters } from "@/components/destinations/DestinationFilters";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { getDestinations } from "@/lib/queries/destinations";
import type { Difficulty } from "@/types/index";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trekking Destinations in Nepal",
  description:
    "Explore ten Himalayan trekking regions across Nepal, from Everest Base Camp to Upper Mustang, with difficulty, altitude, and season at a glance.",
};

interface PageProps {
  searchParams: Promise<{ region?: string; difficulty?: string; sort?: string }>;
}

export default async function DestinationsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const destinations = await getDestinations();
  const regions = Array.from(new Set(destinations.map((d) => d.region))).sort();

  let filtered = destinations.filter((d) => {
    if (params.region && d.region !== params.region) return false;
    if (params.difficulty && d.difficulty !== (params.difficulty as Difficulty))
      return false;
    return true;
  });

  switch (params.sort) {
    case "altitude":
      filtered = [...filtered].sort((a, b) => b.max_altitude - a.max_altitude);
      break;
    case "duration":
      filtered = [...filtered].sort((a, b) => a.duration_days - b.duration_days);
      break;
    default:
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Ten Regions, One Range"
          title="Trekking destinations"
          description="Every route we run, from teahouse classics to remote restricted areas — pick a region to see the packages built around it."
        />

        <div className="mt-10">
          <DestinationFilters regions={regions} />
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border py-20 text-center">
            <p className="text-base font-semibold text-ink">
              No destinations match those filters
            </p>
            <p className="mt-2 text-sm text-muted">
              Try a different region or difficulty level.
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}
