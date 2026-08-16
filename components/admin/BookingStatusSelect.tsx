"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { updateBookingStatus } from "@/lib/actions/bookings";
import { cn } from "@/lib/utils";
import type { BookingStatus } from "@/types/index";

const toneClasses: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export function BookingStatusSelect({ id, status }: { id: string; status: BookingStatus }) {
  const [isPending, startTransition] = useTransition();

  function handleChange(next: BookingStatus) {
    startTransition(async () => {
      const result = await updateBookingStatus(id, next);
      if (result.success) {
        toast.success(`Marked as ${next}.`);
      } else {
        toast.error(result.error ?? "Could not update status.");
      }
    });
  }

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) => handleChange(e.target.value as BookingStatus)}
      className={cn(
        "rounded-lg border px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-accent-400 disabled:opacity-50",
        toneClasses[status]
      )}
    >
      <option value="pending">Pending</option>
      <option value="confirmed">Confirmed</option>
      <option value="cancelled">Cancelled</option>
    </select>
  );
}
