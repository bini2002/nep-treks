/**
 * Hand-written equivalent of a `supabase gen types typescript` output.
 * If the schema changes, regenerate this with the Supabase CLI:
 *   supabase gen types typescript --project-id <ref> > types/database.ts
 *
 * Each table includes a `Relationships: []` field and the schema includes
 * empty `Views` / `Functions` / `Enums` / `CompositeTypes` — these are
 * required by @supabase/postgrest-js's `GenericSchema` constraint even when
 * unused, or `.insert()` / `.update()` argument types silently collapse to
 * `never`. This matches the exact shape the Supabase CLI generates.
 */

import type { BookingStatus, Difficulty, ItineraryDay } from "./index";

export interface Database {
  public: {
    Tables: {
      destinations: {
        Row: {
          id: string;
          slug: string;
          name: string;
          region: string;
          description: string;
          highlights: string[];
          difficulty: Difficulty;
          best_season: string;
          max_altitude: number;
          duration_days: number;
          images: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          region: string;
          description: string;
          highlights?: string[];
          difficulty: Difficulty;
          best_season: string;
          max_altitude: number;
          duration_days: number;
          images?: string[];
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["destinations"]["Insert"]>;
        Relationships: [];
      };
      packages: {
        Row: {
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
        };
        Insert: {
          id?: string;
          slug: string;
          destination_id: string;
          title: string;
          description: string;
          price: number;
          duration_days: number;
          difficulty: Difficulty;
          group_size: string;
          itinerary?: ItineraryDay[];
          inclusions?: string[];
          exclusions?: string[];
          images?: string[];
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["packages"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "packages_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["id"];
          },
        ];
      };
      bookings: {
        Row: {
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
        };
        Insert: {
          id?: string;
          package_id: string;
          full_name: string;
          email: string;
          phone: string;
          travelers_count: number;
          trek_date: string;
          message?: string | null;
          status?: BookingStatus;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "bookings_package_id_fkey";
            columns: ["package_id"];
            isOneToOne: false;
            referencedRelation: "packages";
            referencedColumns: ["id"];
          },
        ];
      };
      messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["messages"]["Insert"]>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          name: string;
          photo_url: string | null;
          rating: number;
          content: string;
          trek_name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          photo_url?: string | null;
          rating: number;
          content: string;
          trek_name: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["testimonials"]["Insert"]>;
        Relationships: [];
      };
      team_members: {
        Row: {
          id: string;
          name: string;
          role: string;
          photo_url: string | null;
          bio: string;
        };
        Insert: {
          id?: string;
          name: string;
          role: string;
          photo_url?: string | null;
          bio: string;
        };
        Update: Partial<Database["public"]["Tables"]["team_members"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
