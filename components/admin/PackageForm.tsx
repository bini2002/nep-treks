"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { packageSchema } from "@/lib/validations/package";
import { createPackage, updatePackage } from "@/lib/actions/packages";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import type { Package, Destination } from "@/types/index";

const formSchema = packageSchema.omit({ inclusions: true, exclusions: true, images: true });
type FormValues = typeof formSchema._type;

function linesToArray(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

interface PackageFormProps {
  pkg?: Package;
  destinations: Pick<Destination, "id" | "name" | "region">[];
}

export function PackageForm({ pkg, destinations }: PackageFormProps) {
  const router = useRouter();
  const isEditing = !!pkg;
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [inclusionsText, setInclusionsText] = useState(pkg?.inclusions.join("\n") ?? "");
  const [exclusionsText, setExclusionsText] = useState(pkg?.exclusions.join("\n") ?? "");
  const [imagesText, setImagesText] = useState(pkg?.images.join("\n") ?? "");

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: pkg
      ? {
          title: pkg.title,
          slug: pkg.slug,
          destination_id: pkg.destination_id,
          description: pkg.description,
          price: pkg.price,
          duration_days: pkg.duration_days,
          difficulty: pkg.difficulty,
          group_size: pkg.group_size,
          itinerary: pkg.itinerary,
        }
      : {
          title: "",
          slug: "",
          destination_id: destinations[0]?.id ?? "",
          description: "",
          price: 0,
          duration_days: 1,
          difficulty: "Moderate",
          group_size: "2–12 people",
          itinerary: [{ day: 1, title: "", description: "", altitude: undefined, distance_km: undefined }],
        },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "itinerary" });
  const titleValue = watch("title");

  async function onSubmit(values: FormValues) {
    const payload = {
      ...values,
      inclusions: linesToArray(inclusionsText),
      exclusions: linesToArray(exclusionsText),
      images: linesToArray(imagesText),
    };

    const result = isEditing ? await updatePackage(pkg!.id, payload) : await createPackage(payload);

    if (result.success) {
      toast.success(isEditing ? "Package updated." : "Package created.");
      router.push("/admin/packages");
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Title" htmlFor="title" required error={errors.title?.message}>
          <Input
            id="title"
            hasError={!!errors.title}
            {...register("title", {
              onChange: (e) => {
                if (!slugTouched) setValue("slug", slugify(e.target.value));
              },
            })}
          />
        </FormField>
        <FormField
          label="URL slug"
          htmlFor="slug"
          required
          hint={titleValue ? `/packages/${watch("slug") || slugify(titleValue)}` : undefined}
          error={errors.slug?.message}
        >
          <Input
            id="slug"
            hasError={!!errors.slug}
            {...register("slug", { onChange: () => setSlugTouched(true) })}
          />
        </FormField>
      </div>

      <FormField label="Destination" htmlFor="destination_id" required error={errors.destination_id?.message}>
        <Select id="destination_id" hasError={!!errors.destination_id} {...register("destination_id")}>
          {destinations.length === 0 && <option value="">Create a destination first</option>}
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} ({d.region})
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Description" htmlFor="description" required error={errors.description?.message}>
        <Textarea id="description" rows={4} hasError={!!errors.description} {...register("description")} />
      </FormField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <FormField label="Price (USD)" htmlFor="price" required error={errors.price?.message}>
          <Input id="price" type="number" step="0.01" hasError={!!errors.price} {...register("price")} />
        </FormField>
        <FormField label="Duration (days)" htmlFor="duration_days" required error={errors.duration_days?.message}>
          <Input id="duration_days" type="number" hasError={!!errors.duration_days} {...register("duration_days")} />
        </FormField>
        <FormField label="Group size" htmlFor="group_size" required error={errors.group_size?.message}>
          <Input id="group_size" placeholder="2–12 people" hasError={!!errors.group_size} {...register("group_size")} />
        </FormField>
        <FormField label="Difficulty" htmlFor="difficulty" required error={errors.difficulty?.message}>
          <Select id="difficulty" hasError={!!errors.difficulty} {...register("difficulty")}>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Challenging">Challenging</option>
            <option value="Strenuous">Strenuous</option>
          </Select>
        </FormField>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-ink">Day-by-day itinerary</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              append({ day: fields.length + 1, title: "", description: "", altitude: undefined, distance_km: undefined })
            }
          >
            <HiOutlinePlus className="h-4 w-4" />
            Add day
          </Button>
        </div>

        <div className="mt-3 flex flex-col gap-4">
          {fields.map((field, index) => (
            <div key={field.id} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-[80px_1fr]">
                  <FormField label="Day" htmlFor={`itinerary.${index}.day`}>
                    <Input type="number" {...register(`itinerary.${index}.day` as const)} />
                  </FormField>
                  <FormField
                    label="Title"
                    htmlFor={`itinerary.${index}.title`}
                    error={errors.itinerary?.[index]?.title?.message}
                  >
                    <Input
                      placeholder="Fly to Lukla, trek to Phakding"
                      hasError={!!errors.itinerary?.[index]?.title}
                      {...register(`itinerary.${index}.title` as const)}
                    />
                  </FormField>
                </div>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label={`Remove day ${index + 1}`}
                  className="mt-6 shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <HiOutlineTrash className="h-4 w-4" />
                </button>
              </div>

              <FormField
                label="Description"
                htmlFor={`itinerary.${index}.description`}
                className="mt-3"
                error={errors.itinerary?.[index]?.description?.message}
              >
                <Textarea
                  rows={2}
                  hasError={!!errors.itinerary?.[index]?.description}
                  {...register(`itinerary.${index}.description` as const)}
                />
              </FormField>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <FormField label="Altitude (m)" htmlFor={`itinerary.${index}.altitude`}>
                  <Input type="number" {...register(`itinerary.${index}.altitude` as const)} />
                </FormField>
                <FormField label="Distance (km)" htmlFor={`itinerary.${index}.distance_km`}>
                  <Input type="number" step="0.1" {...register(`itinerary.${index}.distance_km` as const)} />
                </FormField>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Inclusions" htmlFor="inclusions" hint="One per line.">
          <Textarea
            id="inclusions"
            rows={4}
            value={inclusionsText}
            onChange={(e) => setInclusionsText(e.target.value)}
            placeholder={"All permits & TIMS card\nTeahouse accommodation\nLicensed guide & porter"}
          />
        </FormField>
        <FormField label="Exclusions" htmlFor="exclusions" hint="One per line.">
          <Textarea
            id="exclusions"
            rows={4}
            value={exclusionsText}
            onChange={(e) => setExclusionsText(e.target.value)}
            placeholder={"International flights\nTravel insurance\nPersonal gear"}
          />
        </FormField>
      </div>

      <FormField label="Image URLs" htmlFor="images" hint="One image URL per line. The first is used as the cover photo.">
        <Textarea
          id="images"
          rows={3}
          value={imagesText}
          onChange={(e) => setImagesText(e.target.value)}
          placeholder="https://picsum.photos/seed/example/1200/800"
        />
      </FormField>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          {isEditing ? "Save changes" : "Create package"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/admin/packages")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
