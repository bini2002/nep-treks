import type { Metadata } from "next";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineClock,
} from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapPlaceholder } from "@/components/shared/MapPlaceholder";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nepal Treks Himalayan — questions about routes, permits, dates, or a custom itinerary.",
};

const infoCards = [
  {
    icon: HiOutlineMapPin,
    title: "Office",
    lines: ["Thamel, Kathmandu", "Bagmati Province, Nepal"],
  },
  {
    icon: HiOutlinePhone,
    title: "Phone",
    lines: ["+977 980 000 0000"],
    href: "tel:+9779800000000",
  },
  {
    icon: HiOutlineEnvelope,
    title: "Email",
    lines: ["hello@nepaltrekshimalayan.com"],
    href: "mailto:hello@nepaltrekshimalayan.com",
  },
  {
    icon: HiOutlineClock,
    title: "Office Hours",
    lines: ["Sun–Fri, 9am–6pm NPT", "Sat: closed"],
  },
];

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's plan your trek"
          description="Questions about routes, permits, or dates? Send a message and a guide from our Kathmandu office will reply within one business day."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoCards.map((card) => (
                <div
                  key={card.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-white p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{card.title}</p>
                    {card.lines.map((line, i) =>
                      card.href && i === 0 ? (
                        <a
                          key={line}
                          href={card.href}
                          className="block text-sm text-muted transition-colors hover:text-primary-700"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm text-muted">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            <MapPlaceholder label="Thamel, Kathmandu" />
          </div>
        </div>
      </Container>
    </div>
  );
}
