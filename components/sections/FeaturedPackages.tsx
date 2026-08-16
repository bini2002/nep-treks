import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";
import { PackageCard } from "@/components/packages/PackageCard";
import type { Package } from "@/types";

export function FeaturedPackages({ packages }: { packages: Package[] }) {
  if (packages.length === 0) return null;

  return (
    <section className="bg-primary-50/50 py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Ready-Made Itineraries"
            title="Popular trek packages"
            description="Fixed-departure and private itineraries with everything — permits, lodging, and guides — built in."
          />
          <Link
            href="/packages"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-700 transition-colors hover:text-accent-600 sm:inline-flex"
          >
            View all packages
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <FadeInStagger className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <FadeInItem key={pkg.id}>
              <PackageCard pkg={pkg} />
            </FadeInItem>
          ))}
        </FadeInStagger>

        <Link
          href="/packages"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 sm:hidden"
        >
          View all packages
          <HiOutlineArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
