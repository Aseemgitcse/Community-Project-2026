"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Compass, Layers, Sparkles, Store } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Hero2DFallback } from "@/components/3d/Hero2DFallback";
import { CulturalCollage } from "@/components/cultural/CulturalCollage";
import { ALL_INDIA_REGIONS, JOURNEY_SCENES } from "@/data/india";
import type { CulturalItem, StateCulturalProfile } from "@/types/india";

const IndiaExperience = dynamic(
  () =>
    import("@/components/3d/IndiaExperience").then((m) => m.IndiaExperience),
  { ssr: false }
);

const STORYTELLING_STEPS = [
  "Collage enters viewport",
  "Camera approaches landscape",
  "Cultural objects detach",
  "Independent 3D motion",
  "Regional editorial story",
  "Objects reassemble",
  "Atmosphere shifts",
  "Next state emerges",
];

interface StateJourneyProps {
  onSelectRegion: (region: StateCulturalProfile) => void;
  onJumpToDiscovery: () => void;
  onJumpToExplorer: () => void;
}

export function StateJourney({
  onSelectRegion,
  onJumpToDiscovery,
  onJumpToExplorer,
}: StateJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedItem, setSelectedItem] = useState<CulturalItem | null>(null);
  const [mount3D, setMount3D] = useState(false);

  // Build Scene 1..11 from JOURNEY_SCENES (plus Scene 12 bridge)
  const scenes = useMemo(() => JOURNEY_SCENES, []);
  const activeRegion = scenes[activeSceneIndex] ?? ALL_INDIA_REGIONS[0];
  const choreographyPhase = Math.min(
    STORYTELLING_STEPS.length - 1,
    Math.floor(((scrollProgress * scenes.length) % 1) * STORYTELLING_STEPS.length)
  );

  useEffect(() => {
    setMount3D(true);
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      const sceneEls = gsap.utils.toArray<HTMLElement>("[data-journey-scene]");
      sceneEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveSceneIndex(idx),
          onEnterBack: () => setActiveSceneIndex(idx),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [scenes.length]);

  const scrollToScene = (idx: number) => {
    const target = document.getElementById(`journey-scene-${idx}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Sticky 3D Backdrop across Hero + Journey */}
      <div className="pointer-events-none sticky top-0 z-0 h-screen w-full overflow-hidden">
        {mount3D ? (
          <IndiaExperience
            activeRegion={activeRegion}
            scrollProgress={scrollProgress}
          />
        ) : (
          <Hero2DFallback activeRegion={activeRegion} />
        )}
        {/* Editorial vignette overlay for crisp typography readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-midnight/70 via-indigo-midnight/35 to-indigo-midnight/92" />
      </div>

      {/* HERO SECTION — ENTER INDIA */}
      <section
        id="hero-enter-india"
        className="relative z-10 -mt-[100vh] flex min-h-screen flex-col justify-between px-6 pb-12 pt-28 md:px-12 lg:px-20"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-antique/35 bg-indigo-deep/75 px-4 py-1.5 text-xs font-medium tracking-widest text-gold-champagne backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-saffron-amber" />
              LOCALROOTS AI · ALL 28 STATES & 8 UNION TERRITORIES
            </div>

            <h1 className="mt-6 font-sans text-4xl font-bold leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
              DISCOVER INDIA.
              <span className="mt-2 block bg-gradient-to-r from-sandstone-beige via-gold-champagne to-saffron-amber bg-clip-text text-transparent">
                ONE ROOT AT A TIME.
              </span>
            </h1>

            <p className="mt-5 max-w-xl font-serif text-xl italic text-sandstone-beige/95 md:text-2xl">
              “Every Place Has a Story. Every Story Has a Root.”
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-sandstone-beige/85 md:text-lg">
              Explore the places, people, flavours and businesses that make
              India extraordinary.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToScene(0)}
                className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-7 py-3.5 text-sm font-semibold text-indigo-midnight shadow-lg shadow-saffron-warm/25 transition-transform hover:scale-[1.03]"
              >
                <Compass className="h-4 w-4" />
                Explore India
              </button>

              <button
                type="button"
                onClick={onJumpToDiscovery}
                className="inline-flex items-center gap-2 rounded-full border border-gold-antique/45 bg-indigo-deep/70 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur transition-colors hover:border-saffron-warm hover:bg-indigo-deep"
              >
                <Store className="h-4 w-4 text-gold-champagne" />
                Discover Local Businesses
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hero Progress & Scroll Cue */}
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-gold-antique/20 pt-5 text-xs text-sandstone-beige/75">
          <span>
            Scroll to travel across India’s architectural monuments, crafts &
            regional kitchens
          </span>
          <button
            type="button"
            onClick={() => scrollToScene(0)}
            className="inline-flex items-center gap-2 text-gold-champagne hover:text-saffron-glow"
          >
            Begin Cultural Journey
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </section>

      {/* FLOATING CHAPTER PROGRESS INDICATOR (Desktop) */}
      <aside
        aria-label="Regional journey progress"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-gold-antique/20 bg-indigo-midnight/80 p-2 backdrop-blur-md xl:flex"
      >
        {scenes.map((scene, idx) => {
          const active = idx === activeSceneIndex;
          return (
            <button
              key={scene.geo.id}
              type="button"
              onClick={() => scrollToScene(idx)}
              title={scene.geo.name}
              className={`group flex items-center gap-2 rounded-lg px-2 py-1 text-left transition-all ${
                active
                  ? "bg-saffron-warm/20 text-saffron-glow"
                  : "text-sandstone-beige/60 hover:text-ivory"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full transition-transform ${
                  active ? "scale-125 bg-saffron-warm" : "bg-gold-antique/40"
                }`}
              />
              <span className="text-[11px] font-medium">{scene.geo.stateUtCode}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={onJumpToExplorer}
          title="Scene 12: Discover Entire India"
          className="mt-1 border-t border-gold-antique/20 px-2 pt-2 text-[10px] font-semibold uppercase tracking-wider text-emerald-jade hover:text-ivory"
        >
          36 Map
        </button>
      </aside>

      {/* SCENES 1 TO 11 — REGIONAL STORYTELLING & CULTURAL COLLAGES */}
      <div className="relative z-10 space-y-24 px-6 pb-24 pt-10 md:px-12 lg:px-20">
        {scenes.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          return (
            <section
              key={scene.geo.id}
              id={`journey-scene-${idx}`}
              data-journey-scene={scene.slug}
              className="mx-auto flex min-h-[92vh] max-w-7xl items-center py-10"
            >
              <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Editorial Narrative Panel */}
                <div className="glass-panel rounded-3xl p-6 shadow-editorial md:p-8 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
                      {scene.journeyTitle ?? `SCENE · ${scene.geo.name}`}
                    </span>
                    <span className="rounded-full border border-gold-antique/25 px-2.5 py-0.5 text-[10px] text-gold-champagne">
                      {scene.geo.capital}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-4xl font-semibold text-ivory md:text-5xl">
                    {scene.geo.name}
                  </h2>

                  <p className="mt-2 font-serif text-lg italic text-gold-champagne">
                    {scene.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-sandstone-beige/85 md:text-base">
                    {scene.editorialIntro}
                  </p>

                  {/* Collage-to-3D choreography indicator */}
                  <div className="mt-5 rounded-2xl border border-gold-antique/15 bg-indigo-midnight/75 p-3">
                    <div className="flex items-center justify-between text-[11px] text-sandstone-beige/75">
                      <span className="inline-flex items-center gap-1.5 font-medium text-ivory">
                        <Layers className="h-3.5 w-3.5 text-saffron-amber" />
                        Collage-to-3D Stage
                      </span>
                      <span>
                        {isActive
                          ? STORYTELLING_STEPS[choreographyPhase]
                          : "Ready in scroll sequence"}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-8 gap-1">
                      {STORYTELLING_STEPS.map((step, sIdx) => (
                        <div
                          key={step}
                          title={step}
                          className={`h-1 rounded-full transition-colors ${
                            isActive && sIdx <= choreographyPhase
                              ? "bg-saffron-warm"
                              : "bg-gold-antique/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Highlight chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {scene.localBusinessFocus.map((focus) => (
                      <span
                        key={focus}
                        className="rounded-full border border-gold-antique/20 bg-indigo-midnight/60 px-3 py-1 text-xs text-ivory/90"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectRegion(scene)}
                      className="inline-flex items-center gap-2 rounded-full bg-gold-antique px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-indigo-midnight transition-transform hover:scale-[1.02]"
                    >
                      Open {scene.geo.name} Dossier
                    </button>
                    <button
                      type="button"
                      onClick={onJumpToDiscovery}
                      className="inline-flex items-center gap-2 rounded-full border border-gold-antique/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:border-saffron-warm"
                    >
                      Find Local Businesses
                    </button>
                  </div>
                </div>

                {/* Editorial Cultural Collage */}
                <div className="lg:col-span-7">
                  <CulturalCollage
                    region={scene}
                    activeStep={isActive ? choreographyPhase : 2}
                    onSelectItem={(item) => setSelectedItem(item)}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Inline cultural item quick-inspection toast */}
      {selectedItem && (
        <div className="fixed bottom-24 left-6 z-40 max-w-sm rounded-2xl border border-gold-antique/35 bg-indigo-midnight/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-amber">
                {selectedItem.stateOrUt} · {selectedItem.category.replace("_", " ")}
              </span>
              <h4 className="mt-0.5 font-serif text-lg font-semibold text-ivory">
                {selectedItem.name}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="rounded-full px-2 py-0.5 text-xs text-sandstone-beige/70 hover:bg-indigo-deep hover:text-ivory"
            >
              Close
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/90">
            {selectedItem.culturalSignificance}
          </p>
          <p className="mt-2 text-[10px] text-sandstone-beige/60">
            3D Motion: {selectedItem.animationType} · {selectedItem.attribution}
          </p>
        </div>
      )}
    </div>
  );
}
