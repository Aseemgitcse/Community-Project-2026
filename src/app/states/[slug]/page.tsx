import { ArrowLeft, MapPin, Sparkles, Store } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CulturalCollage } from "@/components/cultural/CulturalCollage";
import { Footer } from "@/components/platform/Footer";
import { Navbar } from "@/components/platform/Navbar";
import { ALL_INDIA_REGIONS, getRegionBySlug } from "@/data/india";

export function generateStaticParams() {
  return ALL_INDIA_REGIONS.map((region) => ({ slug: region.slug }));
}

export default function StateDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const region = getRegionBySlug(params.slug);
  if (!region) notFound();

  return (
    <div className="min-h-screen bg-indigo-midnight pt-20 text-ivory">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-champagne hover:text-saffron-glow"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All 36 States & Union Territories
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="rounded-full bg-saffron-warm/15 px-3 py-1 text-xs font-semibold text-saffron-glow">
              {region.geo.kind === "union_territory"
                ? "Union Territory"
                : "Indian State"}{" "}
              · {region.geo.id}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-ivory md:text-5xl">
              {region.geo.name}
            </h1>
            <p className="mt-2 font-serif text-xl italic text-gold-champagne">
              {region.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sandstone-beige/85 md:text-base">
              {region.editorialIntro}
            </p>

            <div className="mt-6 rounded-2xl border border-gold-antique/20 bg-indigo-deep/75 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-champagne">
                <MapPin className="h-4 w-4 text-saffron-amber" />
                Capital & Key Cities
              </div>
              <p className="mt-2 text-sm text-ivory">
                Capital: <strong>{region.geo.capital}</strong> ·{" "}
                {region.geo.macroZone} India
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {region.geo.featuredCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-gold-antique/20 bg-indigo-midnight px-3 py-1 text-xs text-sandstone-beige"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/discover?state=${encodeURIComponent(region.geo.id)}`}
                className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-indigo-midnight"
              >
                <Store className="h-4 w-4" />
                Discover Local Businesses
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CulturalCollage region={region} activeStep={4} />
          </div>
        </div>

        {/* Full Cultural Inventory */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 font-serif text-3xl font-semibold text-ivory">
            <Sparkles className="h-6 w-6 text-saffron-amber" />
            Cultural Inventory & 3D Object Specifications
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {region.items.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-gold-antique/20 bg-indigo-deep/70 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-saffron-amber">
                    {item.category.replace("_", " ")}
                  </span>
                  <span className="rounded-full border border-gold-antique/25 px-2.5 py-0.5 text-[10px] text-gold-champagne">
                    Behavior: {item.animationType} · Priority{" "}
                    {item.visualPriority}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ivory">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-sandstone-beige/90">
                  {item.shortDescription}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/75">
                  {item.culturalSignificance}
                </p>
                <p className="mt-3 text-[11px] text-sandstone-beige/55">
                  {item.attribution} · {item.license}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
