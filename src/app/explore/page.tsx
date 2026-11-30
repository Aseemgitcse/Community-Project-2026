"use client";

import { useState } from "react";
import { StateDetailDrawer } from "@/components/cultural/StateDetailDrawer";
import { Footer } from "@/components/platform/Footer";
import { InteractiveIndiaExplorer } from "@/components/platform/InteractiveIndiaExplorer";
import { LocalRootsAssistant } from "@/components/platform/LocalRootsAssistant";
import { Navbar } from "@/components/platform/Navbar";
import type { StateCulturalProfile } from "@/types/india";

export default function ExplorePage() {
  const [drawerRegion, setDrawerRegion] = useState<StateCulturalProfile | null>(
    null
  );

  return (
    <div className="min-h-screen bg-indigo-midnight pt-16 text-ivory">
      <Navbar />
      <main>
        <InteractiveIndiaExplorer
          onSelectRegion={setDrawerRegion}
          onSearchStateBusinesses={(region) => {
            window.location.href = `/discover?state=${encodeURIComponent(region.geo.id)}`;
          }}
        />
      </main>
      <Footer />
      <StateDetailDrawer
        region={drawerRegion}
        onClose={() => setDrawerRegion(null)}
      />
      <LocalRootsAssistant onOpenRegion={setDrawerRegion} />
    </div>
  );
}
