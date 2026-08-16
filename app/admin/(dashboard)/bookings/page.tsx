import type { Metadata } from "next";

import { getBookings } from "@/lib/queries/bookings";
import { BookingsTable } from "./BookingsTable";

export const metadata: Metadata = {
  title: "Bookings",
};

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-ink">Bookings</h1>

        <p className="mt-1 text-sm text-muted">{bookings.length} total</p>
      </div>

      <div className="mt-6">
        <BookingsTable bookings={bookings} />
      </div>
    </div>
  );
}
