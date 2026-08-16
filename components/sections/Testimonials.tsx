import Image from "next/image";
import { HiStar } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";
import type { Testimonial } from "@/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <HiStar
          key={i}
          className={i < rating ? "h-4 w-4 text-accent-500" : "h-4 w-4 text-primary-100"}
        />
      ))}
    </div>
  );
}

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-primary-50/50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Trekker Stories"
          title="Voices from the trail"
          description="Real trekkers, real routes — a few words from the people we've guided to base camp and back."
          align="center"
          className="mx-auto"
        />

        <FadeInStagger className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <FadeInItem key={t.id}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card">
                <StarRating rating={t.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                  &ldquo;{t.content}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-primary-100">
                    {t.photo_url && (
                      <Image src={t.photo_url} alt={t.name} fill className="object-cover" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-muted">{t.trek_name}</p>
                  </div>
                </figcaption>
              </figure>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  );
}
