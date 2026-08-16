import Image from "next/image";
import { FadeInStagger, FadeInItem } from "@/components/shared/FadeIn";
import type { TeamMember } from "@/types/index";

export function TeamGrid({ team }: { team: TeamMember[] }) {
  if (team.length === 0) return null;

  return (
    <FadeInStagger className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
      {team.map((member) => (
        <FadeInItem key={member.id}>
          <div className="text-center">
            <div className="relative mx-auto aspect-square w-full max-w-[160px] overflow-hidden rounded-2xl bg-primary-100">
              {member.photo_url && (
                <Image
                  src={member.photo_url}
                  alt={member.name}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              )}
            </div>
            <p className="mt-4 text-sm font-bold text-ink">{member.name}</p>
            <p className="text-xs uppercase tracking-wide text-accent-600">{member.role}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{member.bio}</p>
          </div>
        </FadeInItem>
      ))}
    </FadeInStagger>
  );
}
