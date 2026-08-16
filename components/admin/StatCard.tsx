import Link from "next/link";
import { type IconType } from "react-icons";
import { Card } from "@/components/ui/Card";

interface StatCardProps {
  label: string;
  value: number;
  icon: IconType;
  href?: string;
  subtext?: string;
}

export function StatCard({ label, value, icon: Icon, href, subtext }: StatCardProps) {
  const content = (
    <Card className="flex items-start justify-between gap-4 p-6 transition-shadow hover:shadow-card-hover">
      <div>
        <p className="text-sm font-medium text-muted">{label}</p>
        <p className="mt-2 text-3xl font-bold text-ink">{value.toLocaleString()}</p>
        {subtext && <p className="mt-1 text-xs text-muted">{subtext}</p>}
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
        <Icon className="h-5 w-5" />
      </span>
    </Card>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
