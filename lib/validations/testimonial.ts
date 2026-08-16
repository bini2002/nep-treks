import { z } from "zod";

export const testimonialSchema = z.object({
  name: z.string().trim().min(2, "Enter a name").max(100),
  photo_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  rating: z.coerce.number().int().min(1).max(5),
  content: z.string().trim().min(10, "Review should be at least 10 characters").max(1000),
  trek_name: z.string().trim().min(2, "Enter the trek name").max(150),
});

export type TestimonialFormValues = z.infer<typeof testimonialSchema>;
