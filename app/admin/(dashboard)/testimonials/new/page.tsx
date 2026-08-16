import type { Metadata } from "next";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const metadata: Metadata = { title: "New Testimonial" };

export default function NewTestimonialPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">New testimonial</h1>
      <p className="mt-1 text-sm text-muted">Feature a trekker review on the homepage.</p>

      <div className="mt-6 max-w-2xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <TestimonialForm />
      </div>
    </div>
  );
}
