import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HiOutlineArrowUpTray,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineFlag,
} from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { StatItem, StatRow } from "@/components/shared/StatRow";
import { ImageGallery } from "@/components/destinations/DestinationGallery";
import { MapPlaceholder } from "@/components/shared/MapPlaceholder";
import { PackageCard } from "@/components/packages/PackageCard";
import { getDestinationBySlug } from "@/lib/queries/destinations";
import { getPackagesByDestination } from "@/lib/queries/packages";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) return {};

  return {
    title: destination.name,
    description: destination.description.slice(0, 155),
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const packages = await getPackagesByDestination(destination.id);

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <nav className="mb-6 text-sm text-muted">
          <Link href="/destinations" className="hover:text-primary-700">
            Destinations
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">{destination.name}</span>
        </nav>

        <ImageGallery images={destination.images} alt={destination.name} />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <DifficultyBadge difficulty={destination.difficulty} />
              <Badge tone="neutral">{destination.region}</Badge>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {destination.name}
            </h1>

            <StatRow className="mt-8">
              <StatItem
                icon={<HiOutlineArrowUpTray className="h-5 w-5" />}
                label="Max Altitude"
                value={`${destination.max_altitude.toLocaleString()} m`}
              />
              <StatItem
                icon={<HiOutlineClock className="h-5 w-5" />}
                label="Duration"
                value={`${destination.duration_days} days`}
              />
              <StatItem
                icon={<HiOutlineCalendarDays className="h-5 w-5" />}
                label="Best Season"
                value={destination.best_season}
              />
              <StatItem
                icon={<HiOutlineFlag className="h-5 w-5" />}
                label="Difficulty"
                value={destination.difficulty}
              />
            </StatRow>

            <div className="prose prose-slate mt-10 max-w-none">
              <h2 className="text-xl font-bold text-ink">Overview</h2>
              <p className="leading-relaxed text-muted">{destination.description}</p>
            </div>

            {destination.highlights.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-bold text-ink">Trip Highlights</h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {destination.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl bg-primary-50 px-4 py-3 text-sm text-ink"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10">
              <h2 className="text-xl font-bold text-ink">Route Map</h2>
              <MapPlaceholder className="mt-4" label={`${destination.name} route overview`} />
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-border bg-white p-6 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                Ready to go?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {packages.length > 0
                  ? `Choose from ${packages.length} package${packages.length === 1 ? "" : "s"} built around ${destination.name}, or get in touch for a custom itinerary.`
                  : `Get in touch and we'll build a custom itinerary around ${destination.name}.`}
              </p>
              <Link
                href={packages[0] ? `/booking/${packages[0].id}` : "/booking"}
                className={buttonVariants({ variant: "accent", className: "mt-5 w-full" })}
              >
                Book This Trek
              </Link>
              <Link href="/contact" className={buttonVariants({ variant: "outline", className: "mt-3 w-full" })}>
                Ask a Question
              </Link>
            </div>
          </aside>
        </div>

        {packages.length > 0 && (
          <div className="mt-16 border-t border-border pt-16">
            <h2 className="text-2xl font-bold text-ink">
              Packages for {destination.name}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
