import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HiStar, HiOutlinePencilSquare, HiOutlinePlus } from "react-icons/hi2";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { EmptyState } from "@/components/admin/EmptyState";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";
import { buttonVariants } from "@/components/ui/Button";
import { getTestimonials } from "@/lib/queries/testimonials";
import { deleteTestimonial } from "@/lib/actions/testimonials";
import type { Testimonial } from "@/types/index";

export const metadata: Metadata = { title: "Testimonials" };
export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials();

  const columns: DataTableColumn<Testimonial>[] = [
    {
      key: "name",
      header: "Trekker",
      sortValue: (t) => t.name,
      render: (t) => (
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-primary-50">
            {t.photo_url && <Image src={t.photo_url} alt="" fill sizes="36px" className="object-cover" />}
          </div>
          <div>
            <p className="font-semibold">{t.name}</p>
            <p className="text-xs text-muted">{t.trek_name}</p>
          </div>
        </div>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      sortValue: (t) => t.rating,
      render: (t) => (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <HiStar key={i} className={i < t.rating ? "h-3.5 w-3.5 text-accent-500" : "h-3.5 w-3.5 text-primary-100"} />
          ))}
        </div>
      ),
    },
    {
      key: "content",
      header: "Review",
      render: (t) => <span className="line-clamp-1 text-muted">{t.content}</span>,
    },
    {
      key: "actions",
      header: "",
      render: (t) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/admin/testimonials/${t.id}/edit`}
            aria-label={`Edit testimonial from ${t.name}`}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <HiOutlinePencilSquare className="h-4 w-4" />
          </Link>
          <DeleteConfirmButton
            itemLabel={`the testimonial from ${t.name}`}
            successMessage="Testimonial deleted."
            onDelete={() => deleteTestimonial(t.id)}
          />
        </div>
      ),
      className: "text-right",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Testimonials</h1>
          <p className="mt-1 text-sm text-muted">{testimonials.length} total</p>
        </div>
        <Link href="/admin/testimonials/new" className={buttonVariants({ variant: "primary" })}>
          <HiOutlinePlus className="h-4 w-4" />
          New Testimonial
        </Link>
      </div>

      <div className="mt-6">
        <DataTable
          data={testimonials}
          columns={columns}
          getRowId={(t) => t.id}
          emptyState={
            <EmptyState
              icon={HiStar}
              title="No testimonials yet"
              description="Add a trekker review to feature it on the homepage."
              actionLabel="New Testimonial"
              actionHref="/admin/testimonials/new"
            />
          }
        />
      </div>
    </div>
  );
}
