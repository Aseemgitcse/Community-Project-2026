"use client";

import {
  BarChart3,
  Clock,
  CreditCard,
  ImagePlus,
  MessageSquare,
  PackagePlus,
  ShieldAlert,
  Sparkles,
  Store,
  UploadCloud,
} from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/platform/Footer";
import { Navbar } from "@/components/platform/Navbar";
import { ALL_INDIA_REGIONS } from "@/data/india";

const VENDOR_MODULES = [
  {
    icon: Store,
    title: "Business Profile & Hours",
    desc: "Manage name, category, India-wide LGD location, operating hours, website, and social links.",
  },
  {
    icon: ImagePlus,
    title: "Photos & Videos Studio",
    desc: "Upload storefront & product media to Supabase Storage with AI tagging & moderation checks.",
  },
  {
    icon: PackagePlus,
    title: "Products & Services",
    desc: "Publish regional crafts, menu items, tour packages, and local service catalogues.",
  },
  {
    icon: MessageSquare,
    title: "Enquiries & Genuine Reviews",
    desc: "Respond to customer messages and review AI-summarised feedback themes.",
  },
  {
    icon: BarChart3,
    title: "Engagement Analytics",
    desc: "Track search impressions, profile visits, saves, and enquiry conversions.",
  },
  {
    icon: CreditCard,
    title: "Free Listing & Growth Plans",
    desc: "Free basic listing, 1-month eligible AI trial, and modular monthly business-growth subscriptions.",
  },
];

export default function VendorPortalPage() {
  const [businessName, setBusinessName] = useState("");
  const [stateId, setStateId] = useState("IN-RJ");
  const [category, setCategory] = useState("Handicrafts & Artisans");
  const [previewNotice, setPreviewNotice] = useState(false);

  return (
    <div className="min-h-screen bg-indigo-midnight pt-20 text-ivory">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
            VENDOR WORKSPACE
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-ivory md:text-5xl">
            Grow Your Local Business Across India
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-sandstone-beige/85 md:text-base">
            Build your verified storefront, showcase regional products and
            services, and activate modular AI assistants—protected by server-side
            Supabase authentication and Row Level Security.
          </p>
        </div>

        {/* Security & Verification Rule Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold-antique/30 bg-indigo-deep/80 p-4 text-xs text-sandstone-beige/90">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-saffron-amber" />
          <div>
            <strong className="text-ivory">
              Trusted Verification Governance:
            </strong>{" "}
            Vendors can submit verification requests and supporting documents,
            but verification status is strictly controlled by server-side admin
            workflows and audit logs. Vendors cannot self-verify businesses.
          </div>
        </div>

        {/* Vendor Feature Architecture */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VENDOR_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="rounded-3xl border border-gold-antique/20 bg-indigo-deep/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-warm/15 text-saffron-amber">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-serif text-xl font-semibold text-ivory">
                  {mod.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/80">
                  {mod.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Onboarding & Verification Request Preview Form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPreviewNotice(true);
            }}
            className="rounded-3xl border border-gold-antique/25 bg-indigo-deep/80 p-6 md:p-8 lg:col-span-7"
          >
            <h2 className="font-serif text-2xl font-semibold text-ivory">
              Vendor Onboarding & Verification Draft
            </h2>
            <p className="mt-1 text-xs text-sandstone-beige/75">
              Connect this form to your authenticated Supabase vendor mutation
              and Storage bucket.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gold-champagne">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Sanganer Heritage Block Prints"
                  className="mt-1.5 w-full rounded-xl border border-gold-antique/25 bg-indigo-midnight px-4 py-2.5 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-gold-champagne">
                    State / Union Territory
                  </label>
                  <select
                    value={stateId}
                    onChange={(e) => setStateId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold-antique/25 bg-indigo-midnight px-3.5 py-2.5 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
                  >
                    {ALL_INDIA_REGIONS.map((r) => (
                      <option key={r.geo.id} value={r.geo.id}>
                        {r.geo.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gold-champagne">
                    Primary Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold-antique/25 bg-indigo-midnight px-3.5 py-2.5 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
                  >
                    <option>Handicrafts & Artisans</option>
                    <option>Regional Food & Kitchens</option>
                    <option>Local Retail Shop</option>
                    <option>Heritage Tourism & Homestay</option>
                    <option>Local Services</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-gold-antique/35 bg-indigo-midnight/60 p-4 text-xs text-sandstone-beige/80">
                <div className="flex items-center gap-2 font-semibold text-ivory">
                  <UploadCloud className="h-4 w-4 text-saffron-amber" />
                  Supporting Verification Documents (Private Storage Bucket)
                </div>
                <p className="mt-1">
                  GST / Udyam / Shop Act / Artisan ID documents are uploaded to
                  a restricted bucket accessible only to the owning vendor and
                  server-authorized admins.
                </p>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-indigo-midnight"
              >
                <Sparkles className="h-4 w-4" />
                Validate Draft UI
              </button>

              {previewNotice && (
                <p className="rounded-xl border border-emerald-jade/40 bg-emerald-forest/25 px-4 py-3 text-xs text-ivory">
                  UI draft validated for{" "}
                  <strong>{businessName || "Business"}</strong> ({category}).
                  Wire your Supabase authenticated session to persist records
                  and submit for admin review.
                </p>
              )}
            </div>
          </form>

          {/* AI Listing & Growth Assistant Panel */}
          <div className="rounded-3xl border border-gold-antique/25 bg-indigo-deep/70 p-6 md:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-saffron-amber">
              <Sparkles className="h-4 w-4" />
              Modular AI Agents for Vendors
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ivory">
              AI Business Growth Toolkit
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-sandstone-beige/85">
              <li className="rounded-2xl border border-gold-antique/15 bg-indigo-midnight/70 p-3.5">
                <strong className="text-ivory">
                  Agent 1 — Listing Assistant:
                </strong>{" "}
                Generates clear descriptions and suggests regional search
                keywords.
              </li>
              <li className="rounded-2xl border border-gold-antique/15 bg-indigo-midnight/70 p-3.5">
                <strong className="text-ivory">
                  Agent 2 — Image & Media Assistant:
                </strong>{" "}
                Tags storefronts and verifies visual relevance before publish.
              </li>
              <li className="rounded-2xl border border-gold-antique/15 bg-indigo-midnight/70 p-3.5">
                <strong className="text-ivory">
                  Agent 4 & 5 — Review & Growth:
                </strong>{" "}
                Extracts genuine review themes and seasonal campaign ideas.
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2 text-xs text-gold-champagne">
              <Clock className="h-4 w-4" />
              Free Basic Tier · 1-Month Eligible AI Trial
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
