"use client";

import { useState } from "react";
import { HiChevronDown, HiOutlineArrowUpTray, HiOutlineMapPin } from "react-icons/hi2";
import { cn } from "@/lib/utils";
import type { ItineraryDay } from "@/types/index";

export function ItineraryAccordion({ itinerary }: { itinerary: ItineraryDay[] }) {
  const [openDay, setOpenDay] = useState<number | null>(itinerary[0]?.day ?? null);

  if (itinerary.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {itinerary.map((day) => {
        const isOpen = openDay === day.day;
        return (
          <div
            key={day.day}
            className="overflow-hidden rounded-xl border border-border bg-white"
          >
            <button
              onClick={() => setOpenDay(isOpen ? null : day.day)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-primary-50/50"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-accent-400">
                  {day.day}
                </span>
                <span className="text-sm font-semibold text-ink sm:text-base">
                  {day.title}
                </span>
              </div>
              <HiChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-muted transition-transform duration-200",
                  isOpen && "rotate-180 text-accent-600"
                )}
              />
            </button>

            {isOpen && (
              <div className="border-t border-border px-5 py-4 pl-[4.25rem]">
                <p className="text-sm leading-relaxed text-muted">{day.description}</p>
                {(day.altitude || day.distance_km) && (
                  <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-primary-700">
                    {day.altitude && (
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineArrowUpTray className="h-3.5 w-3.5" />
                        {day.altitude.toLocaleString()} m
                      </span>
                    )}
                    {day.distance_km && (
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineMapPin className="h-3.5 w-3.5" />
                        {day.distance_km} km
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
