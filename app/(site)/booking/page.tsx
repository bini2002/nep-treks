import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PackageCard } from "@/components/packages/PackageCard";
import { getPackages } from "@/lib/queries/packages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Book a Trek" };

export default async function BookingIndexPage() {
  const packages = await getPackages();

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Book a Trek"
          title="Choose a package to get started"
          description="Pick the package you'd like to book — you'll fill in your details and preferred dates on the next step. No payment is taken online."
        />

        {packages.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border py-20 text-center">
            <p className="text-base font-semibold text-ink">No packages available yet</p>
            <p className="mt-2 text-sm text-muted">Check back soon, or get in touch directly.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
