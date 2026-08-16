import { createClient } from "@/lib/supabase/server";
import type { Package } from "@/types/index";

const PACKAGE_WITH_DESTINATION =
  "*, destination:destinations(id, slug, name, region)";

/** All packages, newest first, each with its parent destination attached. */
export async function getPackages(): Promise<Package[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getPackages:", error.message);
    return [];
  }
  return (data as unknown as Package[]) ?? [];
}

/** A single package by slug, with its destination attached, or null. */
export async function getPackageBySlug(slug: string): Promise<Package | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("getPackageBySlug:", error.message);
    return null;
  }
  return data as unknown as Package | null;
}

/** A single package by its id — used to preselect a package on the booking form. */
export async function getPackageById(id: string): Promise<Package | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getPackageById:", error.message);
    return null;
  }
  return data as unknown as Package | null;
}

/** Featured packages for the landing page, newest first. */
export async function getFeaturedPackages(limit = 3): Promise<Package[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getFeaturedPackages:", error.message);
    return [];
  }
  return (data as unknown as Package[]) ?? [];
}

/** Other packages for the same destination — shown on a destination's page. */
export async function getPackagesByDestination(
  destinationId: string,
  excludePackageId?: string
): Promise<Package[]> {
  const supabase = await createClient();
  let query = supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .eq("destination_id", destinationId);

  if (excludePackageId) {
    query = query.neq("id", excludePackageId);
  }

  const { data, error } = await query.order("price", { ascending: true });

  if (error) {
    console.error("getPackagesByDestination:", error.message);
    return [];
  }
  return (data as unknown as Package[]) ?? [];
}

/** "You might also like" — other packages, preferring ones on the same trek. */
export async function getRelatedPackages(
  currentPackageId: string,
  destinationId: string,
  limit = 3
): Promise<Package[]> {
  const sameDestination = await getPackagesByDestination(
    destinationId,
    currentPackageId
  );
  if (sameDestination.length >= limit) return sameDestination.slice(0, limit);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select(PACKAGE_WITH_DESTINATION)
    .neq("id", currentPackageId)
    .neq("destination_id", destinationId)
    .limit(limit - sameDestination.length);

  if (error) {
    console.error("getRelatedPackages:", error.message);
    return sameDestination;
  }
  return [...sameDestination, ...((data as unknown as Package[]) ?? [])];
}
