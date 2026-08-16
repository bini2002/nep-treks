/**
 * Shared domain types for Nepal Treks Himalayan.
 * These mirror the Supabase schema in `supabase/schema.sql` — keep in sync
 * when the schema changes.
 */

export type Difficulty = "Easy" | "Moderate" | "Challenging" | "Strenuous";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: string;
  description: string;
  highlights: string[];
  difficulty: Difficulty;
  best_season: string;
  max_altitude: number; // metres
  duration_days: number;
  images: string[];
  created_at: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  altitude?: number;
  distance_km?: number;
}

export interface Package {
  id: string;
  slug: string;
  destination_id: string;
  title: string;
  description: string;
  price: number;
  duration_days: number;
  difficulty: Difficulty;
  group_size: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  images: string[];
  created_at: string;
  // Populated via join when fetching with destination context
  destination?: Pick<Destination, "id" | "slug" | "name" | "region">;
}

export interface Booking {
  id: string;
  package_id: string;
  full_name: string;
  email: string;
  phone: string;
  travelers_count: number;
  trek_date: string;
  message: string | null;
  status: BookingStatus;
  created_at: string;
  package?: Pick<Package, "id" | "slug" | "title" | "price">;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo_url: string | null;
  rating: number; // 1–5
  content: string;
  trek_name: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo_url: string | null;
  bio: string;
}

/** Generic shape for admin list filters that accept a text query. */
export interface SearchParams {
  [key: string]: string | string[] | undefined;
}
