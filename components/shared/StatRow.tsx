import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export function StatItem({ icon, label, value }: StatItemProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">{value}</p>
        <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      </div>
    </div>
  );
}

/**
 * Signature "trail marker" stat strip — a thin amber top border evokes an
 * elevation-profile baseline. Reused on destination cards, package cards,
 * and both detail pages so trek vitals always read the same way.
 */
export function StatRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 border-t-2 border-accent-400 pt-5 sm:grid-cols-4",
        className
      )}
    >
      {children}
    </div>
  );
}
