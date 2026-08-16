import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationForm } from "@/components/admin/DestinationForm";
import { createClient } from "@/lib/supabase/server";
import type { Destination } from "@/types/index";

export const metadata: Metadata = { title: "Edit Destination" };
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditDestinationPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: destination } = await supabase
    .from("destinations")
    .select("*")
    .eq("id", id)
    .maybeSingle<Destination>();

  if (!destination) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Edit destination</h1>
      <p className="mt-1 text-sm text-muted">{destination.name}</p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <DestinationForm destination={destination} />
      </div>
    </div>
  );
}
