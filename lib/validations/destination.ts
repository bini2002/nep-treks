import { z } from "zod";

export const difficultyEnum = z.enum(["Easy", "Moderate", "Challenging", "Strenuous"]);

export const destinationSchema = z.object({
  name: z.string().trim().min(2, "Enter a destination name").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Enter a URL slug")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only"),
  region: z.string().trim().min(2, "Enter a region").max(120),
  description: z.string().trim().min(20, "Description should be at least 20 characters"),
  highlights: z.array(z.string().trim().min(1)).default([]),
  difficulty: difficultyEnum,
  best_season: z.string().trim().min(2, "Enter the best season"),
  max_altitude: z.coerce.number().int().min(0, "Enter altitude in metres"),
  duration_days: z.coerce.number().int().min(1, "Enter duration in days"),
  images: z.array(z.string().url("Each image must be a valid URL")).default([]),
});

export type DestinationFormValues = z.infer<typeof destinationSchema>;
