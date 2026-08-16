import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HiCheck,
  HiOutlineXMark,
  HiOutlineClock,
  HiOutlineUserGroup,
  HiOutlineFlag,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { StatItem, StatRow } from "@/components/shared/StatRow";
import { ImageGallery } from "@/components/destinations/DestinationGallery";
import { ItineraryAccordion } from "@/components/packages/ItineraryAccordion";
import { PackageCard } from "@/components/packages/PackageCard";
import { formatPrice } from "@/lib/utils";
import { getPackageBySlug, getRelatedPackages } from "@/lib/queries/packages";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return {};

  return {
    title: pkg.title,
    description: pkg.description.slice(0, 155),
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const related = pkg.destination
    ? await getRelatedPackages(pkg.id, pkg.destination.id)
    : [];

  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <Container>
        <nav className="mb-6 text-sm text-muted">
          <Link href="/packages" className="hover:text-primary-700">
            Packages
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">{pkg.title}</span>
        </nav>

        <ImageGallery images={pkg.images} alt={pkg.title} />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <DifficultyBadge difficulty={pkg.difficulty} />
              {pkg.destination && (
                <Link href={`/destinations/${pkg.destination.slug}`}>
                  <Badge tone="neutral">{pkg.destination.name}</Badge>
                </Link>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {pkg.title}
            </h1>

            <StatRow className="mt-8">
              <StatItem
                icon={<HiOutlineCurrencyDollar className="h-5 w-5" />}
                label="Price pp"
                value={formatPrice(pkg.price)}
              />
              <StatItem
                icon={<HiOutlineClock className="h-5 w-5" />}
                label="Duration"
                value={`${pkg.duration_days} days`}
              />
              <StatItem
                icon={<HiOutlineUserGroup className="h-5 w-5" />}
                label="Group Size"
                value={pkg.group_size}
              />
              <StatItem
                icon={<HiOutlineFlag className="h-5 w-5" />}
                label="Difficulty"
                value={pkg.difficulty}
              />
            </StatRow>

            <div className="prose prose-slate mt-10 max-w-none">
              <h2 className="text-xl font-bold text-ink">Overview</h2>
              <p className="leading-relaxed text-muted">{pkg.description}</p>
            </div>

            {pkg.itinerary.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold text-ink">Day-by-Day Itinerary</h2>
                <div className="mt-4">
                  <ItineraryAccordion itinerary={pkg.itinerary} />
                </div>
              </div>
            )}

            {(pkg.inclusions.length > 0 || pkg.exclusions.length > 0) && (
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h2 className="text-lg font-bold text-ink">What&rsquo;s Included</h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                        <HiCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">Not Included</h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                        <HiOutlineXMark className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-border bg-white p-6 shadow-card">
              <p className="text-3xl font-bold text-ink">
                {formatPrice(pkg.price)}
                <span className="text-sm font-normal text-muted"> / person</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                {pkg.duration_days} days &middot; {pkg.group_size}
              </p>
              <Link
                href={`/booking/${pkg.id}`}
                className={buttonVariants({ variant: "accent", className: "mt-5 w-full" })}
              >
                Book This Package
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "outline", className: "mt-3 w-full" })}
              >
                Ask a Question
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-16">
            <h2 className="text-2xl font-bold text-ink">You might also like</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <PackageCard key={r.id} pkg={r} />
              ))}
            </div>
          </div>
        )}
      </Container>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-white/95 p-4 shadow-card-hover backdrop-blur-sm lg:hidden">
        <Container className="flex items-center justify-between gap-4 px-0">
          <div>
            <p className="text-lg font-bold text-ink">{formatPrice(pkg.price)}</p>
            <p className="text-xs text-muted">per person</p>
          </div>
          <Link
            href={`/booking/${pkg.id}`}
            className={buttonVariants({ variant: "accent" })}
          >
            Book Now
          </Link>
        </Container>
      </div>
    </div>
  );
}
