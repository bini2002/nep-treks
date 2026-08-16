import type { Metadata } from "next";
import Image from "next/image";
import {
  HiOutlineHandRaised,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineHeart,
} from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";
import { TeamGrid } from "@/components/about/TeamGrid";
import { Timeline } from "@/components/about/Timeline";
import { getTeamMembers } from "@/lib/queries/team";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nepal Treks Himalayan is a Kathmandu-based trekking company run by local, IFMGA-trained guides since 2010.",
};

const values = [
  {
    icon: HiOutlineHandRaised,
    title: "Fair to our crew",
    description:
      "Porters and guides are paid above the Nepal Tourism Board's minimum wage guidelines, with insurance on every trek.",
  },
  {
    icon: HiOutlineGlobeAsiaAustralia,
    title: "Light on the trail",
    description:
      "Leave No Trace practice on every departure, with waste carried out and reusable water systems provided.",
  },
  {
    icon: HiOutlineHeart,
    title: "Honest about difficulty",
    description:
      "We'd rather turn away a booking than put someone on a route their fitness or acclimatisation schedule can't support.",
  },
];

export default async function AboutPage() {
  const team = await getTeamMembers();

  return (
    <>
      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">
              Our Story
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Built by trekkers, run by locals
            </h1>
            <div className="prose prose-slate mt-5 max-w-none">
              <p className="leading-relaxed text-muted">
                Nepal Treks Himalayan started in 2010 with three Sherpa
                guides and a single fixed departure to Poon Hill. Fifteen
                years on, we&rsquo;re still a Kathmandu-based, majority
                Nepali-owned agency — every guide on our roster was born and
                raised in the region they lead treks through.
              </p>
              <p className="leading-relaxed text-muted">
                That local-first approach shapes everything: acclimatisation
                schedules built around real weather patterns, teahouse
                partnerships that put money back into the villages we pass
                through, and itineraries written by people who&rsquo;ve
                walked every switchback themselves.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
              <Image
                src="https://picsum.photos/seed/trek-team-briefing/1000/750"
                alt="Guide team briefing trekkers before a departure"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Mission & values"
            align="center"
            className="mx-auto"
          />
          <FadeInStagger className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {values.map((value) => (
              <FadeInItem key={value.title}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-white p-8 text-center shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-accent-400">
                    <value.icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Fifteen Years on the Trail" title="Our journey" />
          <div className="mt-14">
            <Timeline />
          </div>
        </Container>
      </section>

      {team.length > 0 && (
        <section className="bg-primary-50/50 py-20">
          <Container>
            <SectionHeading
              eyebrow="Meet the Team"
              title="The guides & crew behind every trek"
              align="center"
              className="mx-auto"
            />
            <div className="mt-14">
              <TeamGrid team={team} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
