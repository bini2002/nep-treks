import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { Difficulty, BookingStatus } from "@/types";

type BadgeTone = "primary" | "accent" | "neutral" | "success" | "warning" | "danger";

const toneClasses: Record<BadgeTone, string> = {
  primary: "bg-primary-50 text-primary-700",
  accent: "bg-accent-100 text-accent-800",
  neutral: "bg-primary-50 text-muted",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}

const difficultyTone: Record<Difficulty, BadgeTone> = {
  Easy: "success",
  Moderate: "accent",
  Challenging: "warning",
  Strenuous: "danger",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return <Badge tone={difficultyTone[difficulty]}>{difficulty}</Badge>;
}

const statusTone: Record<BookingStatus, BadgeTone> = {
  pending: "warning",
  confirmed: "success",
  cancelled: "danger",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}
