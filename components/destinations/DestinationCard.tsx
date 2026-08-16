import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowUpRight, HiOutlineMapPin } from "react-icons/hi2";
import { Card } from "@/components/ui/Card";
import { DifficultyBadge } from "@/components/ui/Badge";
import type { Destination } from "@/types/index";

export function DestinationCard({ destination }: { destination: Destination }) {
  const cover = destination.images?.[0];

  return (
    <Link href={`/destinations/${destination.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
        <div className="relative aspect-[4/3] overflow-hidden bg-primary-50">
          {cover && (
            <Image
              src={cover}
              alt={destination.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute left-4 top-4">
            <DifficultyBadge difficulty={destination.difficulty} />
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-accent-600">
            <HiOutlineMapPin className="h-3.5 w-3.5" />
            {destination.region}
          </div>
          <h3 className="mt-2 flex items-start justify-between gap-2 text-lg font-bold text-ink">
            {destination.name}
            <HiOutlineArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600" />
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {destination.description}
          </p>
          <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted">
            <span>{destination.max_altitude.toLocaleString()} m max</span>
            <span aria-hidden="true">&middot;</span>
            <span>{destination.duration_days} days</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
