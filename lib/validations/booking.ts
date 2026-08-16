import { z } from "zod";

export const bookingSchema = z.object({
  package_id: z.string().uuid("Choose a package"),
  full_name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
  travelers_count: z.coerce
    .number({ invalid_type_error: "Enter number of travelers" })
    .int()
    .min(1, "At least 1 traveler")
    .max(20, "For groups over 20, contact us directly"),
  trek_date: z
    .string()
    .min(1, "Choose a trek date")
    .refine((val) => new Date(val).getTime() > Date.now(), {
      message: "Trek date must be in the future",
    }),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
