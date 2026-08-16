import type { Metadata } from "next";
import { Suspense } from "react";
import { TbMountain } from "react-icons/tb";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Admin Login" };

export default function AdminLoginPage() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-card-hover">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-accent-400">
          <TbMountain className="h-6 w-6" strokeWidth={2.25} />
        </span>
        <h1 className="mt-4 text-xl font-bold text-ink">Admin sign in</h1>
        <p className="mt-1 text-sm text-muted">Nepal Treks Himalayan dashboard</p>
      </div>

      <div className="mt-8">
        {/* LoginForm reads useSearchParams() for a post-login redirect
            target, which requires a Suspense boundary to be statically
            prerenderable. */}
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
