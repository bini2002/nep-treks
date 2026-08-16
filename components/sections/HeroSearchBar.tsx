"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { HiOutlineMapPin, HiOutlineChartBarSquare, HiMagnifyingGlass } from "react-icons/hi2";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function HeroSearchBar({ regions }: { regions: string[] }) {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [difficulty, setDifficulty] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region) params.set("region", region);
    if (difficulty) params.set("difficulty", difficulty);
    router.push(`/destinations${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-white/95 p-3 shadow-card-hover backdrop-blur-sm sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-2 px-2">
        <HiOutlineMapPin className="h-5 w-5 shrink-0 text-primary-600" />
        <Select
          aria-label="Region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="h-11 border-none px-0 focus:ring-0"
        >
          <option value="">Any region</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </Select>
      </div>

      <div className="hidden h-8 w-px bg-border sm:block" />

      <div className="flex flex-1 items-center gap-2 px-2">
        <HiOutlineChartBarSquare className="h-5 w-5 shrink-0 text-primary-600" />
        <Select
          aria-label="Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="h-11 border-none px-0 focus:ring-0"
        >
          <option value="">Any difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Moderate">Moderate</option>
          <option value="Challenging">Challenging</option>
          <option value="Strenuous">Strenuous</option>
        </Select>
      </div>

      <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
        <HiMagnifyingGlass className="h-4 w-4" />
        Find My Trek
      </Button>
    </form>
  );
}
