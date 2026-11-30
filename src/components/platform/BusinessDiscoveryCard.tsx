"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, MapPin, Star, Store } from "lucide-react";
import Link from "next/link";
import type { BusinessListing } from "@/types/business";

interface BusinessDiscoveryCardProps {
  business: BusinessListing;
}

export function BusinessDiscoveryCard({
  business,
}: BusinessDiscoveryCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-gold-antique/20 bg-indigo-deep/80 p-5 shadow-card transition-colors hover:border-saffron-warm/50"
    >
      <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-gold-antique/15 bg-gradient-to-br from-indigo-velvet to-indigo-midnight">
        {business.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={business.imageUrl}
            alt={business.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Store className="h-10 w-10 text-gold-antique/50" />
        )}

        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-indigo-midnight/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-champagne backdrop-blur">
            {business.category}
          </span>
        </div>

        {business.verificationStatus === "verified" && (
          <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-rich/90 px-2.5 py-1 text-[10px] font-semibold text-ivory backdrop-blur">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified
          </div>
        )}
      </div>

      <h3 className="font-serif text-xl font-semibold text-ivory">
        {business.name}
      </h3>

      <p className="mt-1 flex items-center gap-1.5 text-xs text-sandstone-beige/75">
        <MapPin className="h-3.5 w-3.5 text-saffron-amber" />
        {[
          business.location.locality,
          business.location.cityOrTown,
          business.location.stateUtName,
          business.location.pinCode,
        ]
          .filter(Boolean)
          .join(", ")}
      </p>

      <p className="mt-2.5 line-clamp-2 text-sm text-sandstone-beige/85">
        {business.description}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-gold-antique/15 pt-4">
        <div className="flex items-center gap-1.5 text-xs text-gold-champagne">
          <Star className="h-3.5 w-3.5 fill-saffron-amber text-saffron-amber" />
          <span>
            {business.rating !== null
              ? `${business.rating.toFixed(1)} (${business.reviewCount})`
              : "No reviews yet"}
          </span>
        </div>

        <Link
          href={`/discover?business=${encodeURIComponent(business.slug)}`}
          className="inline-flex items-center gap-1 rounded-full bg-saffron-warm/15 px-3 py-1.5 text-xs font-semibold text-saffron-glow transition-colors hover:bg-saffron-warm hover:text-indigo-midnight"
        >
          View Business
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
