import { Container } from "@/components/ui/Container";
import { FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";

const stats = [
  { value: "500+", label: "Treks Completed" },
  { value: "15", label: "Years Guiding Nepal" },
  { value: "50+", label: "Expert Local Guides" },
  { value: "4.9/5", label: "Average Trekker Rating" },
];

export function StatsBar() {
  return (
    <section className="border-y border-primary-800 bg-primary-900">
      <Container>
        <FadeInStagger className="grid grid-cols-2 divide-y divide-primary-800 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <FadeInItem key={stat.label}>
              <div className="flex flex-col items-center gap-1 px-6 py-10 text-center">
                <p className="text-3xl font-bold text-accent-400 sm:text-4xl">{stat.value}</p>
                <p className="text-xs font-medium uppercase tracking-wider text-white/70">
                  {stat.label}
                </p>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  );
}
