import {
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
  HiOutlineGlobeAsiaAustralia,
} from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";

const features = [
  {
    icon: HiOutlineAcademicCap,
    title: "Expert Local Guides",
    description:
      "Every trek is led by IFMGA-trained, Nepal-born guides who know each pass, teahouse, and weather pattern firsthand.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Small Group Sizes",
    description:
      "We cap most departures at 12 trekkers, so the pace stays human and your guide actually knows your name.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Safety First",
    description:
      "Daily acclimatisation planning, satellite communication on remote routes, and a 24/7 base-camp support line.",
  },
  {
    icon: HiOutlineGlobeAsiaAustralia,
    title: "Sustainable & Responsible",
    description:
      "Fair wages for porters and crew, Leave No Trace practice, and direct investment back into the villages we pass through.",
  },
];

export function WhyTrekWithUs() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Trek With Us"
          title="Built by trekkers, run by locals"
          description="Fifteen years of putting people safely on Himalayan trails — with the local knowledge that only comes from calling these mountains home."
        />

        <FadeInStagger className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FadeInItem key={feature.title}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-accent-400">
                  <feature.icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  );
}
