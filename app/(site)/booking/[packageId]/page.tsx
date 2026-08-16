import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiOutlineClock, HiOutlineUserGroup } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { DifficultyBadge } from "@/components/ui/Badge";
import { BookingForm } from "@/components/booking/BookingForm";
import { formatPrice } from "@/lib/utils";
import { getPackageById } from "@/lib/queries/packages";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ packageId: string }>;
}

export const metadata: Metadata = { title: "Book Your Trek" };

export default async function BookingPackagePage({ params }: PageProps) {
  const { packageId } = await params;
  const pkg = await getPackageById(packageId);
  if (!pkg) notFound();

  const cover = pkg.images?.[0];

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <nav className="mb-6 text-sm text-muted">
          <Link href={`/packages/${pkg.slug}`} className="hover:text-primary-700">
            {pkg.title}
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">Book</span>
        </nav>

        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">
            Booking Request
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Book {pkg.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Submitting this form reserves your spot as{" "}
            <strong className="text-ink">pending</strong> — no payment is taken online.
            A coordinator will follow up by email to confirm dates and arrange a deposit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <BookingForm pkg={pkg} />
          </div>

          <aside className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
              {cover && (
                <div className="relative aspect-[4/3]">
                  <Image src={cover} alt={pkg.title} fill sizes="400px" className="object-cover" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <DifficultyBadge difficulty={pkg.difficulty} />
                </div>
                <h2 className="mt-3 text-lg font-bold text-ink">{pkg.title}</h2>
                {pkg.destination && (
                  <p className="text-sm text-muted">{pkg.destination.name}</p>
                )}
                <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <HiOutlineClock className="h-3.5 w-3.5" />
                    {pkg.duration_days} days
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <HiOutlineUserGroup className="h-3.5 w-3.5" />
                    {pkg.group_size}
                  </span>
                </div>
                <p className="mt-4 text-2xl font-bold text-ink">
                  {formatPrice(pkg.price)}
                  <span className="text-sm font-normal text-muted"> / person</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
