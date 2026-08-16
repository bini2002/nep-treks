import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function SiteLoading() {
  return (
    <Container className="py-24">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="mt-4 h-10 w-2/3" />
      <Skeleton className="mt-8 h-64 w-full" />
    </Container>
  );
}
