import Link from "next/link";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa6";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";

const exploreLinks = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Trek Packages" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const companyLinks = [
  { href: "/booking", label: "Book a Trek" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/admin/login", label: "Admin Login" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebookF },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://youtube.com", label: "YouTube", icon: FaYoutube },
  { href: "https://wa.me/9770000000000", label: "WhatsApp", icon: FaWhatsapp },
];

export function Footer() {
  return (
    <footer className="bg-primary-950 text-white/70">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed">
            Guided Himalayan treks across Nepal — Everest, Annapurna, Langtang
            and beyond — led by local, IFMGA-trained guides since 2010.
          </p>
          <div className="mt-2 flex items-center gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent-500 hover:text-primary-950"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="flex flex-col gap-3">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm transition-colors hover:text-accent-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm transition-colors hover:text-accent-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-3">
              <HiOutlineMapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>Thamel, Kathmandu, Nepal</span>
            </li>
            <li className="flex items-center gap-3">
              <HiOutlinePhone className="h-4 w-4 shrink-0 text-accent-400" />
              <a href="tel:+9779800000000" className="transition-colors hover:text-accent-400">
                +977 980 000 0000
              </a>
            </li>
            <li className="flex items-center gap-3">
              <HiOutlineEnvelope className="h-4 w-4 shrink-0 text-accent-400" />
              <a
                href="mailto:hello@nepaltrekshimalayan.com"
                className="transition-colors hover:text-accent-400"
              >
                hello@nepaltrekshimalayan.com
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Nepal Treks Himalayan. All rights reserved.</p>
          <p>Registered trekking agency &middot; Nepal Tourism Board</p>
        </Container>
      </div>
    </footer>
  );
}
