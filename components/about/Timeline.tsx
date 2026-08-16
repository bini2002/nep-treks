import { FadeIn } from "@/components/shared/FadeIn";

const milestones = [
  {
    year: "2010",
    title: "First guided departure",
    description:
      "Founded in Thamel by three Sherpa guides with a single fixed departure to Poon Hill.",
  },
  {
    year: "2014",
    title: "Everest & Annapurna added",
    description:
      "Expanded to the two classic circuits as our guide roster grew to fifteen.",
  },
  {
    year: "2018",
    title: "Nepal Tourism Board registration",
    description:
      "Formalised as a registered trekking agency, with insured porters and fixed fair-wage policies.",
  },
  {
    year: "2022",
    title: "Restricted-area permits",
    description:
      "Began running Upper Mustang and Kanchenjunga departures under special-area permits.",
  },
  {
    year: "2025",
    title: "500th trek completed",
    description:
      "Crossed 500 completed departures across ten regions, with a 4.9/5 average trekker rating.",
  },
];

/**
 * Chronological milestone list — numbered/dated markers are justified here
 * because the order genuinely encodes company history, unlike a decorative
 * 01/02/03 list.
 */
export function Timeline() {
  return (
    <div className="relative pl-10 sm:pl-12">
      <div
        className="absolute bottom-1 left-4 top-1 w-px bg-border sm:left-5"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-10">
        {milestones.map((milestone, i) => (
          <FadeIn key={milestone.year} y={16} delay={i * 0.05}>
            <div className="relative">
              <span className="absolute -left-10 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-accent-500 sm:-left-12" />
              <p className="text-sm font-bold text-accent-600">{milestone.year}</p>
              <h3 className="mt-1 text-base font-bold text-ink">{milestone.title}</h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                {milestone.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
