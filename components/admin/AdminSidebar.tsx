"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiOutlineSquares2X2,
  HiOutlineMapPin,
  HiOutlineArchiveBox,
  HiOutlineCalendarDays,
  HiOutlineEnvelope,
  HiOutlineStar,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";
import { Logo } from "@/components/shared/Logo";
import { LogoutButton } from "./LogoutButton";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  pendingBookings?: number;
  unreadMessages?: number;
}

export function AdminSidebar({ pendingBookings = 0, unreadMessages = 0 }: AdminSidebarProps) {
  const pathname = usePathname();

  const links = [
    { href: "/admin", label: "Dashboard", icon: HiOutlineSquares2X2, exact: true },
    { href: "/admin/destinations", label: "Destinations", icon: HiOutlineMapPin },
    { href: "/admin/packages", label: "Packages", icon: HiOutlineArchiveBox },
    {
      href: "/admin/bookings",
      label: "Bookings",
      icon: HiOutlineCalendarDays,
      badge: pendingBookings,
    },
    {
      href: "/admin/messages",
      label: "Messages",
      icon: HiOutlineEnvelope,
      badge: unreadMessages,
    },
    { href: "/admin/testimonials", label: "Testimonials", icon: HiOutlineStar },
  ];

  return (
    <div className="flex h-full flex-col bg-primary-950 text-white">
      <div className="p-6">
        <Logo tone="light" />
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {links.map((link) => {
          const isActive = link.exact
            ? pathname === link.href
            : pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="flex items-center gap-3">
                <link.icon className="h-5 w-5" />
                {link.label}
              </span>
              {!!link.badge && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1.5 text-[11px] font-bold text-primary-950">
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <HiOutlineArrowTopRightOnSquare className="h-5 w-5" />
          View site
        </a>
        <LogoutButton />
      </div>
    </div>
  );
}
