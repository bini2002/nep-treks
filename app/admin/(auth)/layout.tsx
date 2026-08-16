export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="topo-strip flex min-h-screen items-center justify-center bg-primary-950 px-6">
      {children}
    </div>
  );
}
