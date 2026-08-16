"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";
import { submitContactMessage } from "@/lib/actions/contact";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    const result = await submitContactMessage(values);
    if (result.success) {
      toast.success("Message sent — we'll reply within one business day.");
      reset();
    } else {
      toast.error(result.error ?? "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" required error={errors.name?.message}>
          <Input id="name" placeholder="Jane Trekker" hasError={!!errors.name} {...register("name")} />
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

      <FormField label="Subject" htmlFor="subject" required error={errors.subject?.message}>
        <Input
          id="subject"
          placeholder="Question about Everest Base Camp"
          hasError={!!errors.subject}
          {...register("subject")}
        />
      </FormField>

      <FormField label="Message" htmlFor="message" required error={errors.message?.message}>
        <Textarea
          id="message"
          rows={6}
          placeholder="Tell us about the trek you're planning, your dates, and your group size..."
          hasError={!!errors.message}
          {...register("message")}
        />
      </FormField>

      <Button type="submit" variant="accent" size="lg" isLoading={isSubmitting} className="sm:self-start">
        <HiOutlinePaperAirplane className="h-4 w-4" />
        Send Message
      </Button>
    </form>
  );
}
