"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { testimonialSchema, type TestimonialFormValues } from "@/lib/validations/testimonial";
import { createTestimonial, updateTestimonial } from "@/lib/actions/testimonials";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import type { Testimonial } from "@/types/index";

export function TestimonialForm({ testimonial }: { testimonial?: Testimonial }) {
  const router = useRouter();
  const isEditing = !!testimonial;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: testimonial
      ? {
          name: testimonial.name,
          photo_url: testimonial.photo_url ?? "",
          rating: testimonial.rating,
          content: testimonial.content,
          trek_name: testimonial.trek_name,
        }
      : { name: "", photo_url: "", rating: 5, content: "", trek_name: "" },
  });

  async function onSubmit(values: TestimonialFormValues) {
    const result = isEditing
      ? await updateTestimonial(testimonial!.id, values)
      : await createTestimonial(values);

    if (result.success) {
      toast.success(isEditing ? "Testimonial updated." : "Testimonial created.");
      router.push("/admin/testimonials");
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Trekker name" htmlFor="name" required error={errors.name?.message}>
          <Input id="name" hasError={!!errors.name} {...register("name")} />
        </FormField>
        <FormField label="Trek name" htmlFor="trek_name" required error={errors.trek_name?.message}>
          <Input
            id="trek_name"
            placeholder="Everest Base Camp"
            hasError={!!errors.trek_name}
            {...register("trek_name")}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          label="Photo URL"
          htmlFor="photo_url"
          hint="Optional — leave blank for a placeholder avatar."
          error={errors.photo_url?.message}
        >
          <Input
            id="photo_url"
            placeholder="https://i.pravatar.cc/150?img=12"
            hasError={!!errors.photo_url}
            {...register("photo_url")}
          />
        </FormField>
        <FormField label="Rating" htmlFor="rating" required error={errors.rating?.message}>
          <Select id="rating" hasError={!!errors.rating} {...register("rating")}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} star{n === 1 ? "" : "s"}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Review" htmlFor="content" required error={errors.content?.message}>
        <Textarea id="content" rows={4} hasError={!!errors.content} {...register("content")} />
      </FormField>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          {isEditing ? "Save changes" : "Create testimonial"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/admin/testimonials")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
