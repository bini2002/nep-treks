"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiBars3 } from "react-icons/hi2";
import { Logo } from "./Logo";
import { MobileMenu, type NavLink } from "./MobileMenu";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links: NavLink[] = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Routes that open on a full-bleed dark hero, so the navbar can start
// transparent and solidify once the visitor scrolls past it.
const TRANSPARENT_START_ROUTES = (pathname: string) =>
  pathname === "/" ||
  pathname === "/about" ||
  /^\/destinations\/[^/]+$/.test(pathname) ||
  /^\/packages\/[^/]+$/.test(pathname);

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const startsTransparent = TRANSPARENT_START_ROUTES(pathname);
  const isSolid = !startsTransparent || isScrolled;

  useEffect(() => {
    if (!startsTransparent) return;
    const onScroll = () => setIsScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [startsTransparent]);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 transition-all duration-300",
        isSolid
          ? "border-b border-border bg-background/95 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <Logo tone={"dark"} />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors",
                  isSolid
                    ? isActive
                      ? "text-primary-700"
                      : "text-ink/80 hover:text-primary-700"
                    : isActive
                    ? "text-primary-700"
                    : "text-ink/80 hover:text-primary-700"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/booking"
            className={cn(
              "hidden lg:inline-flex text-white bg-primary ",
              buttonVariants({ size: "sm" })
            )}
          >
            Book a Trek
          </Link>
          <button
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open menu"
            className={cn(
              "rounded-lg p-2 transition-colors lg:hidden",
              isSolid
                ? "text-ink hover:bg-primary-50"
                : "text-white hover:bg-white/10"
            )}
          >
            <HiBars3 className="h-6 w-6" />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        links={links}
      />
    </header>
  );
}
