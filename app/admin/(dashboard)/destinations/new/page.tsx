import type { Metadata } from "next";
import { DestinationForm } from "@/components/admin/DestinationForm";

export const metadata: Metadata = { title: "New Destination" };

export default function NewDestinationPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">New destination</h1>
      <p className="mt-1 text-sm text-muted">Add a new trekking region.</p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <DestinationForm />
      </div>
    </div>
  );
}
