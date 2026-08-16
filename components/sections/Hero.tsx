import Image from "next/image";
import { HeroSearchBar } from "./HeroSearchBar";
import { Container } from "@/components/ui/Container";

const HERO_IMAGE = "https://picsum.photos/seed/everest-hero-dawn/1920/1080";

export function Hero({ regions }: { regions: string[] }) {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-primary-950">
      <Image
        src="/images/banner.jpg"
        alt="Sunrise over the Himalayan range on the way to Everest Base Camp"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/50 to-primary-950/10"
        aria-hidden="true"
      />
      <div
        className="topo-strip absolute inset-x-0 bottom-0 h-40 opacity-30"
        aria-hidden="true"
      />

      <Container className="relative flex flex-col gap-10 pb-16 pt-40 sm:pb-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-400 backdrop-blur-sm">
            Nepal &middot; Est. 2010
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Walk the roof of the world, guided by the people who call it home.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            Small-group Himalayan treks across Everest, Annapurna, Langtang and
            beyond — planned by local guides who know every switchback,
            teahouse, and weather window.
          </p>
        </div>

        <HeroSearchBar regions={regions} />
      </Container>
    </section>
  );
}
