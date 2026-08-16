import { AdminShell } from "@/components/admin/AdminShell";
import { getDashboardStats } from "@/lib/queries/stats";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const stats = await getDashboardStats();

  return (
    <AdminShell pendingBookings={stats.pendingBookings} unreadMessages={stats.unreadMessages}>
      {children}
    </AdminShell>
  );
}
