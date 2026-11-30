import {
  Activity,
  CheckCircle2,
  FileSearch,
  Globe2,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Footer } from "@/components/platform/Footer";
import { Navbar } from "@/components/platform/Navbar";
import { INDIA_COVERAGE_STATS } from "@/data/india";

const ADMIN_CAPABILITIES = [
  {
    icon: CheckCircle2,
    title: "Verification Queue & Decisions",
    desc: "Inspect vendor documents, approve or reject verification requests, and record every decision immutably.",
  },
  {
    icon: Globe2,
    title: "India Geography Governance",
    desc: `Maintain Country → State/UT (${INDIA_COVERAGE_STATS.totalRegions}) → District → City → Locality → PIN Code integrity.`,
  },
  {
    icon: Users,
    title: "Customers, Vendors & Subscriptions",
    desc: "Oversee registered accounts, publish/unpublish business listings, and manage subscription lifecycles.",
  },
  {
    icon: FileSearch,
    title: "Reports & Review Moderation",
    desc: "Audit reported inaccurate listings and moderate reviews without altering authentic user ratings.",
  },
  {
    icon: Activity,
    title: "Audit Logs & Platform Analytics",
    desc: "Track every privileged admin mutation with timestamped actor, target, and rationale.",
  },
  {
    icon: ShieldCheck,
    title: "Server-Side Role Enforcement",
    desc: "All admin routes require server-verified Supabase role claims and PostgreSQL RLS policies.",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-indigo-midnight pt-20 text-ivory">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
              ADMINISTRATION CONSOLE
            </span>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-ivory md:text-5xl">
              Trust, Verification & Geography Control
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-sandstone-beige/85 md:text-base">
              Protected governance workspace for business verification,
              India-wide LGD location datasets, moderation, and audit logging.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-jade/40 bg-emerald-forest/25 px-4 py-2 text-xs font-semibold text-emerald-jade">
            <Lock className="h-4 w-4" />
            Server-Side Auth Required
          </span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADMIN_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-3xl border border-gold-antique/20 bg-indigo-deep/75 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-antique/15 text-gold-champagne">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-serif text-xl font-semibold text-ivory">
                  {cap.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/80">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-gold-antique/25 bg-indigo-deep/65 p-6 md:p-8">
          <h2 className="font-serif text-2xl font-semibold text-ivory">
            Security & Migration Verification Checklist
          </h2>
          <p className="mt-2 text-sm text-sandstone-beige/80">
            Before connecting live admin actions, verify your remote Supabase
            migration history (`0001_init.sql` through `0005_import_tracking.sql`),
            Row Level Security policies, and server-side admin role checks.
            Never trust client-supplied roles or expose service-role keys in
            browser bundles.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
