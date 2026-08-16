"use client";

import Link from "next/link";
import { HiOutlineCalendarDays } from "react-icons/hi2";

import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { EmptyState } from "@/components/admin/EmptyState";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";
import { BookingStatusSelect } from "@/components/admin/BookingStatusSelect";

import { deleteBooking } from "@/lib/actions/bookings";
import { formatDate, formatPrice } from "@/lib/utils";

import type { Booking } from "@/types/index";

type BookingsTableProps = {
  bookings: Booking[];
};

export function BookingsTable({ bookings }: BookingsTableProps) {
  const columns: DataTableColumn<Booking>[] = [
    {
      key: "full_name",
      header: "Traveler",

      sortValue: (b) => b.full_name,

      render: (b) => (
        <div>
          <p className="font-semibold">{b.full_name}</p>
          <p className="text-xs text-muted">{b.email}</p>
        </div>
      ),
    },

    {
      key: "package",
      header: "Package",

      sortValue: (b) => b.package?.title ?? "",

      render: (b) =>
        b.package ? (
          <Link
            href={`/packages/${b.package.slug}`}
            className="hover:text-primary-700"
          >
            {b.package.title}
          </Link>
        ) : (
          <span className="text-muted">Deleted package</span>
        ),
    },

    {
      key: "trek_date",
      header: "Trek Date",

      sortValue: (b) => b.trek_date,

      render: (b) => formatDate(b.trek_date),
    },

    {
      key: "travelers_count",
      header: "Travelers",

      sortValue: (b) => b.travelers_count,

      render: (b) => b.travelers_count,
    },

    {
      key: "value",
      header: "Est. Value",

      sortValue: (b) => (b.package?.price ?? 0) * b.travelers_count,

      render: (b) =>
        b.package ? formatPrice(b.package.price * b.travelers_count) : "—",
    },

    {
      key: "status",
      header: "Status",

      sortValue: (b) => b.status,

      render: (b) => <BookingStatusSelect id={b.id} status={b.status} />,
    },

    {
      key: "actions",
      header: "",

      render: (b) => (
        <div className="flex justify-end">
          <DeleteConfirmButton
            itemLabel={`${b.full_name}'s booking`}
            successMessage="Booking deleted."
            onDelete={() => deleteBooking(b.id)}
          />
        </div>
      ),

      className: "text-right",
    },
  ];

  return (
    <DataTable
      data={bookings}
      columns={columns}
      getRowId={(b) => b.id}
      emptyState={
        <EmptyState
          icon={HiOutlineCalendarDays}
          title="No booking requests yet"
          description="Booking requests submitted from the public site will show up here as pending."
        />
      }
    />
  );
}
