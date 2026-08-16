"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineArchiveBox, HiOutlinePencilSquare } from "react-icons/hi2";

import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { EmptyState } from "@/components/admin/EmptyState";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";
import { DifficultyBadge } from "@/components/ui/Badge";

import { formatPrice } from "@/lib/utils";
import { deletePackage } from "@/lib/actions/packages";

import type { Package } from "@/types/index";

type PackagesTableProps = {
  packages: Package[];
};

export function PackagesTable({ packages }: PackagesTableProps) {
  const columns: DataTableColumn<Package>[] = [
    {
      key: "title",
      header: "Package",

      sortValue: (p) => p.title,

      render: (p) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-primary-50">
            {p.images[0] && (
              <Image
                src={p.images[0]}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            )}
          </div>

          <div>
            <p className="font-semibold">{p.title}</p>

            <p className="text-xs text-muted">
              {p.destination?.name ?? "No destination"}
            </p>
          </div>
        </div>
      ),
    },

    {
      key: "price",
      header: "Price",

      sortValue: (p) => p.price,

      render: (p) => formatPrice(p.price),
    },

    {
      key: "duration_days",
      header: "Duration",

      sortValue: (p) => p.duration_days,

      render: (p) => `${p.duration_days}d`,
    },

    {
      key: "difficulty",
      header: "Difficulty",

      sortValue: (p) => p.difficulty,

      render: (p) => <DifficultyBadge difficulty={p.difficulty} />,
    },

    {
      key: "actions",
      header: "",

      render: (p) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/admin/packages/${p.id}/edit`}
            aria-label={`Edit ${p.title}`}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <HiOutlinePencilSquare className="h-4 w-4" />
          </Link>

          <DeleteConfirmButton
            itemLabel={p.title}
            successMessage="Package deleted."
            onDelete={() => deletePackage(p.id)}
          />
        </div>
      ),

      className: "text-right",
    },
  ];

  return (
    <DataTable
      data={packages}
      columns={columns}
      getRowId={(p) => p.id}
      emptyState={
        <EmptyState
          icon={HiOutlineArchiveBox}
          title="No packages yet"
          description="Create a destination first, then build a trek package around it — pricing, itinerary, and inclusions all live here."
          actionLabel="New Package"
          actionHref="/admin/packages/new"
        />
      }
    />
  );
}
