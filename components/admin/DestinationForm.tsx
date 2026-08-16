"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { destinationSchema } from "@/lib/validations/destination";
import { createDestination, updateDestination } from "@/lib/actions/destinations";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import type { Destination } from "@/types/index";

const scalarSchema = destinationSchema.omit({ highlights: true, images: true });
type ScalarValues = typeof scalarSchema._type;

function linesToArray(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function DestinationForm({ destination }: { destination?: Destination }) {
  const router = useRouter();
  const isEditing = !!destination;
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [highlightsText, setHighlightsText] = useState(
    destination?.highlights.join("\n") ?? ""
  );
  const [imagesText, setImagesText] = useState(destination?.images.join("\n") ?? "");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ScalarValues>({
    resolver: zodResolver(scalarSchema),
    defaultValues: destination
      ? {
          name: destination.name,
          slug: destination.slug,
          region: destination.region,
          description: destination.description,
          difficulty: destination.difficulty,
          best_season: destination.best_season,
          max_altitude: destination.max_altitude,
          duration_days: destination.duration_days,
        }
      : {
          name: "",
          slug: "",
          region: "",
          description: "",
          difficulty: "Moderate",
          best_season: "",
          max_altitude: 0,
          duration_days: 1,
        },
  });

  const nameValue = watch("name");

  async function onSubmit(values: ScalarValues) {
    const payload = {
      ...values,
      highlights: linesToArray(highlightsText),
      images: linesToArray(imagesText),
    };

    const result = isEditing
      ? await updateDestination(destination!.id, payload)
      : await createDestination(payload);

    if (result.success) {
      toast.success(isEditing ? "Destination updated." : "Destination created.");
      router.push("/admin/destinations");
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Name" htmlFor="name" required error={errors.name?.message}>
          <Input
            id="name"
            hasError={!!errors.name}
            {...register("name", {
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
          hint={nameValue ? `/destinations/${watch("slug") || slugify(nameValue)}` : undefined}
          error={errors.slug?.message}
        >
          <Input
            id="slug"
            hasError={!!errors.slug}
            {...register("slug", { onChange: () => setSlugTouched(true) })}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Region" htmlFor="region" required error={errors.region?.message}>
          <Input id="region" placeholder="Khumbu" hasError={!!errors.region} {...register("region")} />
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

      <FormField label="Description" htmlFor="description" required error={errors.description?.message}>
        <Textarea id="description" rows={4} hasError={!!errors.description} {...register("description")} />
      </FormField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <FormField label="Best season" htmlFor="best_season" required error={errors.best_season?.message}>
          <Input
            id="best_season"
            placeholder="Mar–May, Sep–Nov"
            hasError={!!errors.best_season}
            {...register("best_season")}
          />
        </FormField>
        <FormField
          label="Max altitude (m)"
          htmlFor="max_altitude"
          required
          error={errors.max_altitude?.message}
        >
          <Input id="max_altitude" type="number" hasError={!!errors.max_altitude} {...register("max_altitude")} />
        </FormField>
        <FormField
          label="Duration (days)"
          htmlFor="duration_days"
          required
          error={errors.duration_days?.message}
        >
          <Input id="duration_days" type="number" hasError={!!errors.duration_days} {...register("duration_days")} />
        </FormField>
      </div>

      <FormField
        label="Highlights"
        htmlFor="highlights"
        hint="One highlight per line."
      >
        <Textarea
          id="highlights"
          rows={4}
          value={highlightsText}
          onChange={(e) => setHighlightsText(e.target.value)}
          placeholder={"Cross the Cho La pass at 5,420m\nOvernight in Gokyo with Everest views"}
        />
      </FormField>

      <FormField
        label="Image URLs"
        htmlFor="images"
        hint="One image URL per line. The first is used as the cover photo."
      >
        <Textarea
          id="images"
          rows={4}
          value={imagesText}
          onChange={(e) => setImagesText(e.target.value)}
          placeholder="https://picsum.photos/seed/example/1200/800"
        />
      </FormField>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          {isEditing ? "Save changes" : "Create destination"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/admin/destinations")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
