import { z } from "zod";
import { difficultyEnum } from "./destination";

export const itineraryDaySchema = z.object({
  day: z.coerce.number().int().min(1),
  title: z.string().trim().min(1, "Give this day a title"),
  description: z.string().trim().min(1, "Describe this day"),
  altitude: z.coerce.number().int().optional(),
  distance_km: z.coerce.number().optional(),
});

export const packageSchema = z.object({
  title: z.string().trim().min(2, "Enter a package title").max(150),
  slug: z
    .string()
    .trim()
    .min(2, "Enter a URL slug")
    .max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only"),
  destination_id: z.string().uuid("Choose a destination"),
  description: z.string().trim().min(20, "Description should be at least 20 characters"),
  price: z.coerce.number().min(0, "Enter a price"),
  duration_days: z.coerce.number().int().min(1, "Enter duration in days"),
  difficulty: difficultyEnum,
  group_size: z.string().trim().min(1, "e.g. \"2–12 people\""),
  itinerary: z.array(itineraryDaySchema).default([]),
  inclusions: z.array(z.string().trim().min(1)).default([]),
  exclusions: z.array(z.string().trim().min(1)).default([]),
  images: z.array(z.string().url("Each image must be a valid URL")).default([]),
});

export type PackageFormValues = z.infer<typeof packageSchema>;
