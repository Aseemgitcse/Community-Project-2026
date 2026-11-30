"use client";

import { Lock, Mail, ShieldCheck, Store, User } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/platform/Footer";
import { Navbar } from "@/components/platform/Navbar";

export default function AuthPage() {
  const [accountTrack, setAccountTrack] = useState<"customer" | "vendor">(
    "customer"
  );
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-indigo-midnight pt-20 text-ivory">
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col px-6 py-16">
        <div className="rounded-3xl border border-gold-antique/25 bg-indigo-deep/85 p-7 shadow-editorial md:p-9">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
            LOCALROOTS AI ACCESS
          </span>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-ivory">
            Sign In or Create Your Account
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/80">
            Powered by Supabase Authentication. Account roles and business
            memberships are verified server-side—never trusted from client
            state.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-gold-antique/20 bg-indigo-midnight p-1.5">
            <button
              type="button"
              onClick={() => setAccountTrack("customer")}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-colors ${
                accountTrack === "customer"
                  ? "bg-saffron-warm text-indigo-midnight"
                  : "text-sandstone-beige hover:text-ivory"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Customer
            </button>
            <button
              type="button"
              onClick={() => setAccountTrack("vendor")}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-colors ${
                accountTrack === "vendor"
                  ? "bg-saffron-warm text-indigo-midnight"
                  : "text-sandstone-beige hover:text-ivory"
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              Vendor
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-gold-champagne">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sandstone-beige/60" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gold-antique/25 bg-indigo-midnight py-2.5 pl-10 pr-4 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-champagne">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sandstone-beige/60" />
                <input
                  type="password"
                  required
                  minLength={8}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-xl border border-gold-antique/25 bg-indigo-midnight py-2.5 pl-10 pr-4 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-saffron-warm py-3 text-xs font-semibold uppercase tracking-wider text-indigo-midnight"
            >
              <ShieldCheck className="h-4 w-4" />
              Continue as {accountTrack === "customer" ? "Customer" : "Vendor"}
            </button>
          </form>

          {submitted && (
            <p className="mt-4 rounded-xl border border-gold-antique/30 bg-indigo-midnight/85 p-3 text-xs text-sandstone-beige">
              Ready for Supabase Auth hook for <strong>{email}</strong>. Wire
              `supabase.auth.signInWithPassword` / `signUp` from your existing
              project repository.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
