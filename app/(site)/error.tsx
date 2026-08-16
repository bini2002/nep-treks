"use client";

import { useEffect } from "react";
import Link from "next/link";
import { HiOutlineArrowPath, HiOutlineHome } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { Button, buttonVariants } from "@/components/ui/Button";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">
        Trail Interrupted
      </p>
      <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">This page hit a rough patch</h1>
      <p className="mt-4 max-w-md text-muted">
        Something interrupted loading this page. Retry, or head back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset} variant="primary">
          <HiOutlineArrowPath className="h-4 w-4" />
          Try again
        </Button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          <HiOutlineHome className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </Container>
  );
}
