"use client";

import { useTransition } from "react";
import { HiOutlineArrowRightOnRectangle } from "react-icons/hi2";
import { logout } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

export function LogoutButton({ className }: { className?: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => logout())}
      disabled={isPending}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50",
        className
      )}
    >
      <HiOutlineArrowRightOnRectangle className="h-5 w-5" />
      {isPending ? "Signing out..." : "Sign out"}
    </button>
  );
}
