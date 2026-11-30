import { Suspense } from "react";
import { Footer } from "@/components/platform/Footer";
import { LocalDiscoverySection } from "@/components/platform/LocalDiscoverySection";
import { LocalRootsAssistant } from "@/components/platform/LocalRootsAssistant";
import { Navbar } from "@/components/platform/Navbar";

export default function DiscoverPage({
  searchParams,
}: {
  searchParams?: { state?: string };
}) {
  return (
    <div className="min-h-screen bg-indigo-midnight pt-16 text-ivory">
      <Navbar />
      <main>
        <Suspense fallback={<div className="p-12 text-sm">Loading search...</div>}>
          <LocalDiscoverySection preselectedStateId={searchParams?.state ?? ""} />
        </Suspense>
      </main>
      <Footer />
      <LocalRootsAssistant />
    </div>
  );
}
