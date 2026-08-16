"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { HiOutlineLockClosed } from "react-icons/hi2";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { login } from "@/lib/actions/auth";

export function LoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? undefined;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    // On success, login() redirects server-side and this call never
    // resolves with a value — so reaching a result here means it failed.
    const result = await login(values, redirectTo);
    if (result && !result.success) {
      toast.error(result.error ?? "Could not sign in.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <FormField label="Email address" htmlFor="email" required error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="username"
          placeholder="you@nepaltrekshimalayan.com"
          hasError={!!errors.email}
          {...register("email")}
        />
      </FormField>

      <FormField label="Password" htmlFor="password" required error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          hasError={!!errors.password}
          {...register("password")}
        />
      </FormField>

      <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} className="mt-2">
        <HiOutlineLockClosed className="h-4 w-4" />
        Sign In
      </Button>
    </form>
  );
}
