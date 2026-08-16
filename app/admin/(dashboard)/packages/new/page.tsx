import type { Metadata } from "next";
import { PackageForm } from "@/components/admin/PackageForm";
import { getDestinations } from "@/lib/queries/destinations";

export const metadata: Metadata = { title: "New Package" };
export const dynamic = "force-dynamic";

export default async function NewPackagePage() {
  const destinations = await getDestinations();

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">New package</h1>
      <p className="mt-1 text-sm text-muted">Build a trek package around an existing destination.</p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <PackageForm destinations={destinations} />
      </div>
    </div>
  );
}
