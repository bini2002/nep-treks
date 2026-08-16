import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/shared/MotionProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nepaltrekshimalayan.com"),
  title: {
    default: "Nepal Treks Himalayan — Guided Himalayan Trekking",
    template: "%s | Nepal Treks Himalayan",
  },
  description:
    "Guided Himalayan treks across Nepal — Everest Base Camp, Annapurna Circuit, Langtang and beyond — led by local, IFMGA-trained guides.",
  keywords: [
    "Nepal trekking",
    "Everest Base Camp",
    "Annapurna Circuit",
    "Himalayan trek",
    "trekking company Nepal",
  ],
  openGraph: {
    title: "Nepal Treks Himalayan — Guided Himalayan Trekking",
    description:
      "Guided Himalayan treks across Nepal — Everest Base Camp, Annapurna Circuit, Langtang and beyond.",
    siteName: "Nepal Treks Himalayan",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-background font-sans text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>

        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast:
                "!rounded-xl !border !border-border !shadow-card !font-sans",
              title: "!text-ink !font-medium",
              success: "!bg-white",
              error: "!bg-white",
            },
          }}
        />
      </body>
    </html>
  );
}
