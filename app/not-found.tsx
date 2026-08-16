import Link from "next/link";
import { HiOutlineHome, HiOutlineMap } from "react-icons/hi2";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">404</p>
          <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            You&apos;ve wandered off the map
          </h1>
          <p className="mt-4 max-w-md text-muted">
            We couldn&apos;t find the page you were looking for. It may have been moved, or the
            trail marker is missing.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className={buttonVariants({ variant: "primary" })}>
              <HiOutlineHome className="h-4 w-4" />
              Back to home
            </Link>
            <Link href="/destinations" className={buttonVariants({ variant: "outline" })}>
              <HiOutlineMap className="h-4 w-4" />
              Browse destinations
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
