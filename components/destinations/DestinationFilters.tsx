"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { Select } from "@/components/ui/Select";

const sortOptions = [
  { value: "name", label: "Name (A–Z)" },
  { value: "altitude", label: "Altitude (highest first)" },
  { value: "duration", label: "Duration (shortest first)" },
];

export function DestinationFilters({ regions }: { regions: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-5 shadow-card sm:flex-row sm:items-center">
      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
        <HiOutlineAdjustmentsHorizontal className="h-5 w-5 text-primary-600" />
        Filter
      </div>

      <Select
        aria-label="Filter by region"
        value={searchParams.get("region") ?? ""}
        onChange={(e) => setParam("region", e.target.value)}
        className="sm:w-48"
      >
        <option value="">All regions</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </Select>

      <Select
        aria-label="Filter by difficulty"
        value={searchParams.get("difficulty") ?? ""}
        onChange={(e) => setParam("difficulty", e.target.value)}
        className="sm:w-48"
      >
        <option value="">All difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Moderate">Moderate</option>
        <option value="Challenging">Challenging</option>
        <option value="Strenuous">Strenuous</option>
      </Select>

      <Select
        aria-label="Sort destinations"
        value={searchParams.get("sort") ?? "name"}
        onChange={(e) => setParam("sort", e.target.value)}
        className="sm:ml-auto sm:w-56"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
