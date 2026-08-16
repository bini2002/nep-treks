"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { HiOutlineArrowRight, HiOutlinePaperAirplane } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { subscribeNewsletter } from "@/lib/actions/newsletter";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await subscribeNewsletter(email);
    setIsSubmitting(false);

    if (result.success) {
      toast.success("You're on the list — expect trail stories, not spam.");
      setEmail("");
    } else {
      toast.error(result.error ?? "Something went wrong. Please try again.");
    }
  }

  return (
    <section className="relative overflow-hidden bg-primary-600">
      <div className="topo-strip pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <Container className="relative flex flex-col items-center gap-8 py-20 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-400">
            <HiOutlinePaperAirplane className="h-3.5 w-3.5" />
            Trail Dispatch
          </span>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Route notes, season updates, and new departures
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            One email a month. No spam, unsubscribe any time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full flex-1 rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent-400"
          />
          <Button type="submit" variant="accent" size="md" isLoading={isSubmitting} className="shrink-0">
            Subscribe
            <HiOutlineArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </Container>
    </section>
  );
}
