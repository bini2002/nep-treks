import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn } from "@/components/shared/FadeIn";
import { DestinationCarousel } from "./DestinationCarousel";
import type { Destination } from "@/types";

export function FeaturedDestinations({ destinations }: { destinations: Destination[] }) {
  if (destinations.length === 0) return null;

  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Where to Trek"
            title="Featured destinations"
            description="From Everest's icy amphitheatre to Mustang's hidden desert kingdom — ten regions, one mountain range."
          />
          <Link
            href="/destinations"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-700 transition-colors hover:text-accent-600 sm:inline-flex"
          >
            View all destinations
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <FadeIn className="mt-12" y={12}>
          <DestinationCarousel destinations={destinations} />
        </FadeIn>

        <Link
          href="/destinations"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 sm:hidden"
        >
          View all destinations
          <HiOutlineArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
