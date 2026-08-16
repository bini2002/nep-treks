"use client";

import { useState, type ReactNode } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { AdminSidebar } from "./AdminSidebar";
import { Logo } from "@/components/shared/Logo";

interface AdminShellProps {
  children: ReactNode;
  pendingBookings: number;
  unreadMessages: number;
}

export function AdminShell({ children, pendingBookings, unreadMessages }: AdminShellProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-primary-50/40 lg:flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block lg:w-64 lg:shrink-0">
        <div className="fixed h-screen w-64">
          <AdminSidebar pendingBookings={pendingBookings} unreadMessages={unreadMessages} />
        </div>
      </div>

      {/* Mobile topbar */}
      <div className="flex items-center justify-between border-b border-border bg-white px-4 py-3 lg:hidden">
        <Logo />
        <button
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open admin menu"
          className="rounded-lg p-2 text-ink hover:bg-primary-50"
        >
          <HiBars3 className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile slide-over */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-primary-950/60"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col">
            <div className="relative flex-1">
              <button
                onClick={() => setIsMobileOpen(false)}
                aria-label="Close admin menu"
                className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <HiXMark className="h-5 w-5" />
              </button>
              <AdminSidebar pendingBookings={pendingBookings} unreadMessages={unreadMessages} />
            </div>
          </div>
        </div>
      )}

      <main className="min-w-0 flex-1 p-6 lg:p-10">{children}</main>
    </div>
  );
}
