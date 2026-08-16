"use client";

import { useRef, useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types";

export function DestinationCarousel({ destinations }: { destinations: Destination[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [destinations]);

  function scrollByCard(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const distance = card ? card.offsetWidth + 24 : 320;
    el.scrollBy({ left: distance * direction, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="scrollbar-thin flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
      >
        {destinations.map((destination) => (
          <div
            key={destination.id}
            data-card
            className="w-[280px] shrink-0 snap-start sm:w-[320px]"
          >
            <DestinationCard destination={destination} />
          </div>
        ))}
      </div>

      <div className="mt-2 hidden items-center justify-end gap-2 sm:flex">
        <button
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollLeft}
          aria-label="Scroll destinations left"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-primary-50",
            !canScrollLeft && "cursor-not-allowed opacity-40 hover:bg-white"
          )}
        >
          <HiChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scrollByCard(1)}
          disabled={!canScrollRight}
          aria-label="Scroll destinations right"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-primary-50",
            !canScrollRight && "cursor-not-allowed opacity-40 hover:bg-white"
          )}
        >
          <HiChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
