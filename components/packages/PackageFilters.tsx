"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { Select } from "@/components/ui/Select";

const priceRanges = [
  { value: "", label: "Any price" },
  { value: "0-1000", label: "Under $1,000" },
  { value: "1000-2000", label: "$1,000 – $2,000" },
  { value: "2000-99999", label: "$2,000+" },
];

const durationRanges = [
  { value: "", label: "Any duration" },
  { value: "0-7", label: "Up to 7 days" },
  { value: "8-14", label: "8 – 14 days" },
  { value: "15-99", label: "15+ days" },
];

export function PackageFilters() {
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
        aria-label="Filter by price"
        value={searchParams.get("price") ?? ""}
        onChange={(e) => setParam("price", e.target.value)}
        className="sm:w-48"
      >
        {priceRanges.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>

      <Select
        aria-label="Filter by duration"
        value={searchParams.get("duration") ?? ""}
        onChange={(e) => setParam("duration", e.target.value)}
        className="sm:w-48"
      >
        {durationRanges.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>

      <Select
        aria-label="Filter by difficulty"
        value={searchParams.get("difficulty") ?? ""}
        onChange={(e) => setParam("difficulty", e.target.value)}
        className="sm:ml-auto sm:w-48"
      >
        <option value="">All difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Moderate">Moderate</option>
        <option value="Challenging">Challenging</option>
        <option value="Strenuous">Strenuous</option>
      </Select>
    </div>
  );
}
