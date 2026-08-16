"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { buttonVariants } from "@/components/ui/Button";

export interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-primary-950/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="fixed inset-y-0 right-0 z-50 flex w-[80%] max-w-sm flex-col bg-white px-6 py-8 shadow-card-hover lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="mt-16 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="rounded-lg px-3 py-3 text-lg font-medium text-ink transition-colors hover:bg-primary-50 hover:text-primary-700"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/booking"
              onClick={onClose}
              className={buttonVariants({ variant: "accent", size: "lg", className: "mt-8 w-full" })}
            >
              Book a Trek
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
