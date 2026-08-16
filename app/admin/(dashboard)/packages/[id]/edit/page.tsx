import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageForm } from "@/components/admin/PackageForm";
import { getDestinations } from "@/lib/queries/destinations";
import { getPackageById } from "@/lib/queries/packages";

export const metadata: Metadata = { title: "Edit Package" };
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPackagePage({ params }: PageProps) {
  const { id } = await params;
  const [pkg, destinations] = await Promise.all([getPackageById(id), getDestinations()]);

  if (!pkg) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Edit package</h1>
      <p className="mt-1 text-sm text-muted">{pkg.title}</p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <PackageForm pkg={pkg} destinations={destinations} />
      </div>
    </div>
  );
}
