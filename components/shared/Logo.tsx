import Link from "next/link";
import { TbMountain } from "react-icons/tb";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5"
      aria-label="Nepal Treks Himalayan — home"
    >
      {tone === "dark" ? (
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={500}
          height={500}
          className="w-14"
        />
      ) : (
        <Image
          src="/images/logo-white.png"
          alt="Logo"
          width={500}
          height={500}
          className="w-14"
        />
      )}
    </Link>
  );
}

{
  /* <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-200 group-hover:-translate-y-0.5",
          tone === "dark" ? "bg-primary-600 text-accent-400" : "bg-white/10 text-accent-400"
        )}
      >
        <TbMountain className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-bold tracking-tight",
            tone === "dark" ? "text-ink" : "text-white"
          )}
        >
          Nepal Treks
        </span>
        <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent-500">
          Himalayan
        </span>
      </span> */
}
