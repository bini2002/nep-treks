import type { Metadata } from "next";
import Link from "next/link";
import {
  HiOutlineMapPin,
  HiOutlineArchiveBox,
  HiOutlineCalendarDays,
  HiOutlineEnvelope,
  HiOutlinePlus,
} from "react-icons/hi2";
import { StatCard } from "@/components/admin/StatCard";
import { buttonVariants } from "@/components/ui/Button";
import { getDashboardStats } from "@/lib/queries/stats";

export const metadata: Metadata = { title: "Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            An overview of destinations, packages, bookings, and messages.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/destinations/new" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <HiOutlinePlus className="h-4 w-4" />
            Destination
          </Link>
          <Link href="/admin/packages/new" className={buttonVariants({ variant: "primary", size: "sm" })}>
            <HiOutlinePlus className="h-4 w-4" />
            Package
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Destinations"
          value={stats.destinations}
          icon={HiOutlineMapPin}
          href="/admin/destinations"
        />
        <StatCard
          label="Packages"
          value={stats.packages}
          icon={HiOutlineArchiveBox}
          href="/admin/packages"
        />
        <StatCard
          label="Bookings"
          value={stats.bookings}
          icon={HiOutlineCalendarDays}
          href="/admin/bookings"
          subtext={`${stats.pendingBookings} pending`}
        />
        <StatCard
          label="Messages"
          value={stats.messages}
          icon={HiOutlineEnvelope}
          href="/admin/messages"
          subtext={`${stats.unreadMessages} unread`}
        />
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-white p-6">
        <h2 className="text-base font-bold text-ink">Quick tips</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
          <li>&middot; New bookings and messages arrive as &ldquo;pending&rdquo; / unread — clear them from their list pages.</li>
          <li>&middot; Packages must be linked to an existing destination — create the destination first.</li>
          <li>&middot; Deleting a destination fails if packages still reference it — remove or reassign those first.</li>
        </ul>
      </div>
    </div>
  );
}
