"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineMapPin, HiOutlinePencilSquare } from "react-icons/hi2";

import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { EmptyState } from "@/components/admin/EmptyState";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";
import { DifficultyBadge } from "@/components/ui/Badge";

import { deleteDestination } from "@/lib/actions/destinations";

import type { Destination } from "@/types/index";

type DestinationsTableProps = {
  destinations: Destination[];
};

export function DestinationsTable({ destinations }: DestinationsTableProps) {
  const columns: DataTableColumn<Destination>[] = [
    {
      key: "name",
      header: "Destination",

      sortValue: (d) => d.name,

      render: (d) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-primary-50">
            {d.images[0] && (
              <Image
                src={d.images[0]}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            )}
          </div>

          <div>
            <p className="font-semibold">{d.name}</p>
            <p className="text-xs text-muted">/{d.slug}</p>
          </div>
        </div>
      ),
    },

    {
      key: "region",
      header: "Region",

      sortValue: (d) => d.region,

      render: (d) => d.region,
    },

    {
      key: "difficulty",
      header: "Difficulty",

      sortValue: (d) => d.difficulty,

      render: (d) => <DifficultyBadge difficulty={d.difficulty} />,
    },

    {
      key: "max_altitude",
      header: "Altitude",

      sortValue: (d) => d.max_altitude,

      render: (d) => `${d.max_altitude.toLocaleString()} m`,
    },

    {
      key: "duration_days",
      header: "Duration",

      sortValue: (d) => d.duration_days,

      render: (d) => `${d.duration_days}d`,
    },

    {
      key: "actions",
      header: "",

      render: (d) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/admin/destinations/${d.id}/edit`}
            aria-label={`Edit ${d.name}`}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <HiOutlinePencilSquare className="h-4 w-4" />
          </Link>

          <DeleteConfirmButton
            itemLabel={d.name}
            successMessage="Destination deleted."
            onDelete={() => deleteDestination(d.id)}
          />
        </div>
      ),

      className: "text-right",
    },
  ];

  return (
    <DataTable
      data={destinations}
      columns={columns}
      getRowId={(d) => d.id}
      emptyState={
        <EmptyState
          icon={HiOutlineMapPin}
          title="No destinations yet"
          description="Add your first trekking region — Everest, Annapurna, Langtang — to start building packages around it."
          actionLabel="New Destination"
          actionHref="/admin/destinations/new"
        />
      }
    />
  );
}
