import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { createClient } from "@/lib/supabase/server";
import type { Testimonial } from "@/types/index";

export const metadata: Metadata = { title: "Edit Testimonial" };
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTestimonialPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: testimonial } = await supabase
    .from("testimonials")
    .select("*")
    .eq("id", id)
    .maybeSingle<Testimonial>();

  if (!testimonial) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Edit testimonial</h1>
      <p className="mt-1 text-sm text-muted">{testimonial.name}</p>

      <div className="mt-6 max-w-2xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <TestimonialForm testimonial={testimonial} />
      </div>
    </div>
  );
}
