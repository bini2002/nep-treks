import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PackageFilters } from "@/components/packages/PackageFilters";
import { PackageCard } from "@/components/packages/PackageCard";
import { getPackages } from "@/lib/queries/packages";
import type { Difficulty } from "@/types/index";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trek Packages",
  description:
    "Fixed-departure and private Himalayan trek packages across Nepal, with permits, lodging, and guides included.",
};

interface PageProps {
  searchParams: Promise<{ price?: string; duration?: string; difficulty?: string }>;
}

function parseRange(value: string | undefined): [number, number] | null {
  if (!value) return null;
  const [min, max] = value.split("-").map(Number);
  if (Number.isNaN(min) || Number.isNaN(max)) return null;
  return [min, max];
}

export default async function PackagesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const packages = await getPackages();

  const priceRange = parseRange(params.price);
  const durationRange = parseRange(params.duration);

  const filtered = packages.filter((pkg) => {
    if (priceRange && (pkg.price < priceRange[0] || pkg.price > priceRange[1])) return false;
    if (
      durationRange &&
      (pkg.duration_days < durationRange[0] || pkg.duration_days > durationRange[1])
    )
      return false;
    if (params.difficulty && pkg.difficulty !== (params.difficulty as Difficulty))
      return false;
    return true;
  });

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Ready-Made Itineraries"
          title="Trek packages"
          description="Every package includes permits, teahouse or camping accommodation, a guide, and porter support — priced and ready to book."
        />

        <div className="mt-10">
          <PackageFilters />
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border py-20 text-center">
            <p className="text-base font-semibold text-ink">
              No packages match those filters
            </p>
            <p className="mt-2 text-sm text-muted">
              Try widening the price or duration range.
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}
