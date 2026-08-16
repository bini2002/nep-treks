import Image from "next/image";
import Link from "next/link";
import { HiOutlineClock, HiOutlineArrowUpRight } from "react-icons/hi2";
import { Card } from "@/components/ui/Card";
import { DifficultyBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import type { Package } from "@/types";

export function PackageCard({ pkg }: { pkg: Package }) {
  const cover = pkg.images?.[0];

  return (
    <Link href={`/packages/${pkg.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
        <div className="relative aspect-[4/3] overflow-hidden bg-primary-50">
          {cover && (
            <Image
              src={cover}
              alt={pkg.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute left-4 top-4">
            <DifficultyBadge difficulty={pkg.difficulty} />
          </div>
          <div className="absolute bottom-4 right-4 rounded-lg bg-white/95 px-3 py-1.5 shadow-soft backdrop-blur-sm">
            <span className="text-sm font-bold text-primary-700">{formatPrice(pkg.price)}</span>
            <span className="text-xs text-muted"> pp</span>
          </div>
        </div>

        <div className="p-6">
          {pkg.destination && (
            <p className="text-xs font-medium uppercase tracking-wide text-accent-600">
              {pkg.destination.name}
            </p>
          )}
          <h3 className="mt-2 flex items-start justify-between gap-2 text-lg font-bold text-ink">
            {pkg.title}
            <HiOutlineArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600" />
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{pkg.description}</p>
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
            <HiOutlineClock className="h-3.5 w-3.5" />
            <span>{pkg.duration_days} days</span>
            <span aria-hidden="true">&middot;</span>
            <span>{pkg.group_size}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
