"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HiOutlineCheckCircle, HiOutlineCalendarDays } from "react-icons/hi2";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button, buttonVariants } from "@/components/ui/Button";
import { bookingSchema, type BookingFormValues } from "@/lib/validations/booking";
import { submitBooking } from "@/lib/actions/booking";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import type { Package } from "@/types/index";

export function BookingForm({ pkg }: { pkg: Package }) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      package_id: pkg.id,
      full_name: "",
      email: "",
      phone: "",
      travelers_count: 1,
      trek_date: "",
      message: "",
    },
  });

  async function onSubmit(values: BookingFormValues) {
    const result = await submitBooking(values);
    if (result.success) {
      setIsConfirmed(true);
    } else {
      toast.error(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (isConfirmed) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-white p-10 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <HiOutlineCheckCircle className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-xl font-bold text-ink">Booking request received</h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Thanks — your request for <strong className="text-ink">{pkg.title}</strong> is
          in as <strong className="text-ink">pending</strong>. A trip coordinator will
          email you within one business day to confirm dates and take a deposit.
        </p>
        <Link href="/packages" className={buttonVariants({ variant: "outline", className: "mt-6" })}>
          Browse more packages
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8"
    >
      <input type="hidden" {...register("package_id")} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="full_name" required error={errors.full_name?.message}>
          <Input
            id="full_name"
            placeholder="Jane Trekker"
            hasError={!!errors.full_name}
            {...register("full_name")}
          />
        </FormField>
        <FormField label="Email address" htmlFor="email" required error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            hasError={!!errors.email}
            {...register("email")}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Phone number" htmlFor="phone" required error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 555 123 4567"
            hasError={!!errors.phone}
            {...register("phone")}
          />
        </FormField>
        <FormField
          label="Number of travelers"
          htmlFor="travelers_count"
          required
          error={errors.travelers_count?.message}
        >
          <Input
            id="travelers_count"
            type="number"
            min={1}
            max={20}
            hasError={!!errors.travelers_count}
            {...register("travelers_count")}
          />
        </FormField>
      </div>

      <FormField
        label="Preferred trek date"
        htmlFor="trek_date"
        required
        hint="We'll confirm exact availability by email."
        error={errors.trek_date?.message}
      >
        <div className="relative">
          <HiOutlineCalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            id="trek_date"
            type="date"
            className="pl-11"
            hasError={!!errors.trek_date}
            {...register("trek_date")}
          />
        </div>
      </FormField>

      <FormField
        label="Special requests"
        htmlFor="message"
        hint="Dietary needs, fitness concerns, single supplement, anything else we should know."
        error={errors.message?.message}
      >
        <Textarea id="message" rows={4} hasError={!!errors.message} {...register("message")} />
      </FormField>

      <div className="flex items-center justify-between border-t border-border pt-5">
        <div>
          <p className="text-xs text-muted">Estimated total</p>
          <p className="text-lg font-bold text-ink">{formatPrice(pkg.price)}
            <span className="text-xs font-normal text-muted"> / person</span>
          </p>
        </div>
        <Button type="submit" variant="accent" size="lg" isLoading={isSubmitting}>
          Request Booking
        </Button>
      </div>
    </form>
  );
}
