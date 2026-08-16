import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlinePlus } from "react-icons/hi2";

import { buttonVariants } from "@/components/ui/Button";
import { getPackages } from "@/lib/queries/packages";
import { PackagesTable } from "./PackagesTable";

export const metadata: Metadata = {
  title: "Packages",
};

export const dynamic = "force-dynamic";

export default async function AdminPackagesPage() {
  const packages = await getPackages();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Packages</h1>

          <p className="mt-1 text-sm text-muted">{packages.length} total</p>
        </div>

        <Link
          href="/admin/packages/new"
          className={buttonVariants({ variant: "primary" })}
        >
          <HiOutlinePlus className="h-4 w-4" />
          New Package
        </Link>
      </div>

      <div className="mt-6">
        <PackagesTable packages={packages} />
      </div>
    </div>
  );
}
