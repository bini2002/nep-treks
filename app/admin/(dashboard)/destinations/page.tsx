import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlinePlus } from "react-icons/hi2";

import { buttonVariants } from "@/components/ui/Button";
import { getDestinations } from "@/lib/queries/destinations";
import { DestinationsTable } from "./DestinationsTable";

export const metadata: Metadata = {
  title: "Destinations",
};

export const dynamic = "force-dynamic";

export default async function AdminDestinationsPage() {
  const destinations = await getDestinations();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Destinations</h1>

          <p className="mt-1 text-sm text-muted">{destinations.length} total</p>
        </div>

        <Link
          href="/admin/destinations/new"
          className={buttonVariants({ variant: "primary" })}
        >
          <HiOutlinePlus className="h-4 w-4" />
          New Destination
        </Link>
      </div>

      <div className="mt-6">
        <DestinationsTable destinations={destinations} />
      </div>
    </div>
  );
}
