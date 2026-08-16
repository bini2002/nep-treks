import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    body: [
      "We collect information you provide directly to us, including your name, email address, phone number, and any details you share through our contact form or booking requests — such as preferred trek dates, group size, and special requests.",
      "We also collect basic technical information automatically, such as browser type and pages visited, to help us understand how the site is used and to keep it working reliably.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "2. How We Use Your Information",
    body: [
      "We use the information you provide to respond to enquiries, process booking requests, coordinate trek logistics with our guides and partners, and send you relevant updates about a trip you've booked or asked about.",
      "We do not use your information for automated decision-making, and we do not sell your personal information to third parties.",
    ],
  },
  {
    id: "sharing-your-information",
    title: "3. Sharing Your Information",
    body: [
      "We share booking details with the guides, porters, and local partners directly involved in delivering your trek, and with permit authorities where required by Nepali law (for example, national park entry and TIMS permits).",
      "We may share information with service providers who help us run this website and store our data, under agreements that require them to protect it.",
    ],
  },
  {
    id: "data-retention",
    title: "4. Data Retention",
    body: [
      "We retain booking and enquiry records for as long as needed to deliver your trek and meet our accounting and legal obligations, after which we delete or anonymise the data.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies",
    body: [
      "This site uses a small number of essential cookies to keep you signed in to the admin dashboard and to remember basic preferences. We do not use third-party advertising or tracking cookies.",
    ],
  },
  {
    id: "your-rights",
    title: "6. Your Rights",
    body: [
      "You can ask us what personal information we hold about you, request a correction, or ask us to delete it, subject to our legal and contractual obligations (for example, records required for completed bookings).",
      "To make a request, contact us using the details on our Contact page.",
    ],
  },
  {
    id: "security",
    title: "7. Security",
    body: [
      "We use industry-standard technical measures, including encrypted connections and access-controlled databases, to protect the information you share with us. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    body: [
      "We may update this policy from time to time. Material changes will be reflected by an updated revision date at the top of this page.",
    ],
  },
  {
    id: "contact",
    title: "9. Contact Us",
    body: [
      "If you have questions about this policy or how we handle your information, reach out via our Contact page or email hello@nepaltrekshimalayan.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted">Last updated: 1 January 2026</p>

          <div className="prose prose-slate mt-10 max-w-none">
            <p className="leading-relaxed text-muted">
              This policy explains what personal information Nepal Treks
              Himalayan collects when you use this website or book a trek
              with us, and how we use, share, and protect it.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-xl font-bold text-ink">{section.title}</h2>
                <div className="mt-3 flex flex-col gap-3">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="text-sm leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside className="hidden lg:col-span-1 lg:block">
          <nav className="sticky top-28 rounded-2xl border border-border bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              On this page
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-muted transition-colors hover:text-primary-700"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </Container>
    </div>
  );
}
