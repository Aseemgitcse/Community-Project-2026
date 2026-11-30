"use client";

import { useState } from "react";
import { StateDetailDrawer } from "@/components/cultural/StateDetailDrawer";
import { StateJourney } from "@/components/cultural/StateJourney";
import { AdditionalSections } from "@/components/platform/AdditionalSections";
import { Footer } from "@/components/platform/Footer";
import { InteractiveIndiaExplorer } from "@/components/platform/InteractiveIndiaExplorer";
import { LocalDiscoverySection } from "@/components/platform/LocalDiscoverySection";
import { LocalRootsAssistant } from "@/components/platform/LocalRootsAssistant";
import { Navbar } from "@/components/platform/Navbar";
import type { StateCulturalProfile } from "@/types/india";

export function HomeExperienceShell() {
  const [drawerRegion, setDrawerRegion] = useState<StateCulturalProfile | null>(
    null
  );
  const [selectedBusinessStateId, setSelectedBusinessStateId] = useState("");

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchStateBusinesses = (region: StateCulturalProfile) => {
    setSelectedBusinessStateId(region.geo.id);
    jumpTo("discover-local");
  };

  return (
    <div className="relative min-h-screen bg-indigo-midnight text-ivory">
      <Navbar />

      <main>
        {/* Hero ("Enter India") + Scenes 1..11 Cinematic Scroll Journey */}
        <StateJourney
          onSelectRegion={setDrawerRegion}
          onJumpToDiscovery={() => jumpTo("discover-local")}
          onJumpToExplorer={() => jumpTo("india-explorer")}
        />

        {/* Scene 12: Interactive India Explorer (All 28 States & 8 UTs) */}
        <InteractiveIndiaExplorer
          onSelectRegion={setDrawerRegion}
          onSearchStateBusinesses={handleSearchStateBusinesses}
        />

        {/* Transition into Functional Business Search Platform */}
        <LocalDiscoverySection preselectedStateId={selectedBusinessStateId} />

        {/* Sections A-F: Heritage, Food, Artisans, Hidden Gems, Vendor AI, Community */}
        <AdditionalSections onSelectRegion={setDrawerRegion} />
      </main>

      <Footer />

      {/* Cultural Dossier Slide-Over Drawer */}
      <StateDetailDrawer
        region={drawerRegion}
        onClose={() => setDrawerRegion(null)}
        onSearchBusinesses={handleSearchStateBusinesses}
      />

      {/* Floating LocalRoots AI Assistant */}
      <LocalRootsAssistant onOpenRegion={setDrawerRegion} />
    </div>
  );
}
