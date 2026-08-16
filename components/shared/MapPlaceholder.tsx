import { HiOutlineMapPin } from "react-icons/hi2";
import { cn } from "@/lib/utils";

export function MapPlaceholder({
  label = "Interactive route map coming soon",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "topo-strip relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-border bg-primary-50",
        className
      )}
    >
      <div className="flex flex-col items-center gap-2 rounded-xl bg-white/90 px-6 py-4 text-center shadow-soft backdrop-blur-sm">
        <HiOutlineMapPin className="h-6 w-6 text-primary-600" />
        <p className="text-sm font-medium text-ink">{label}</p>
      </div>
    </div>
  );
}
