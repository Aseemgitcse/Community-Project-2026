"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, ShieldAlert, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { ALL_INDIA_REGIONS } from "@/data/india";
import type { StateCulturalProfile } from "@/types/india";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  matchedRegion?: StateCulturalProfile;
}

const SUGGESTED_PROMPTS = [
  "Where can I find authentic local food?",
  "What are the famous places in Jaipur?",
  "Find traditional handicrafts in Karnataka.",
  "What should I explore in Kerala?",
];

function buildGroundedReply(prompt: string): {
  text: string;
  matchedRegion?: StateCulturalProfile;
} {
  const q = prompt.toLowerCase();

  const matched = ALL_INDIA_REGIONS.find(
    (r) =>
      q.includes(r.geo.name.toLowerCase()) ||
      q.includes(r.geo.capital.toLowerCase()) ||
      r.geo.featuredCities.some((c) => q.includes(c.toLowerCase()))
  );

  if (matched) {
    const monuments = matched.items
      .filter((i) => i.category === "monument" || i.category === "tourism")
      .map((i) => i.name);
    const crafts = matched.items
      .filter((i) => i.category === "handicraft" || i.category === "textile")
      .map((i) => i.name);
    const foods = matched.items
      .filter((i) => i.category === "food")
      .map((i) => i.name);

    const parts = [
      `In ${matched.geo.name} (${matched.geo.capital} capital), curated cultural records highlight:`,
      monuments.length ? `• Landmarks: ${monuments.join(", ")}` : null,
      crafts.length ? `• Traditional Crafts & Textiles: ${crafts.join(", ")}` : null,
      foods.length ? `• Regional Cuisine: ${foods.join(", ")}` : null,
      `• Local Business Categories: ${matched.localBusinessFocus.join(", ")}.`,
      `Note: This is AI-assisted cultural guidance. Live storefront hours, availability, and ratings appear only after connecting verified Supabase business listings.`,
    ].filter(Boolean);

    return { text: parts.join("\n"), matchedRegion: matched };
  }

  if (q.includes("food") || q.includes("eat") || q.includes("cuisine")) {
    return {
      text:
        "India's curated regional culinary trail spans Dal Baati Churma & Ghewar (Rajasthan), Amritsari Kulcha & Sarson da Saag (Punjab), Dhokla & Thepla (Gujarat), Mysore Masala Dosa & Mysore Pak (Karnataka), Kerala Sadya & Appam (Kerala), and Hyderabadi Biryani (Telangana).\n\nSelect any state in the Discover What's Local search panel to query verified kitchens once Supabase is connected.",
    };
  }

  return {
    text:
      "I can help you explore curated landmarks, regional foods, and traditional crafts across all 28 States and 8 Union Territories—or guide you to the right State/District filters in LocalRoots Discovery. Try asking about Jaipur, Karnataka, Kerala, Punjab, or Assam.",
  };
}

interface LocalRootsAssistantProps {
  onOpenRegion?: (region: StateCulturalProfile) => void;
}

export function LocalRootsAssistant({
  onOpenRegion,
}: LocalRootsAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Namaste! I am the LocalRoots AI Discovery Assistant. Ask me about Indian regional heritage, cuisines, crafts, or how to filter local businesses across India.",
    },
  ]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildGroundedReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        role: "assistant",
        text: reply.text,
        matchedRegion: reply.matchedRegion,
      },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Floating Orb Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open LocalRoots AI Assistant"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-gold-antique/50 bg-gradient-to-r from-indigo-deep via-indigo-velvet to-indigo-deep px-4 py-3 text-xs font-semibold text-ivory shadow-2xl shadow-saffron-warm/20 transition-transform hover:scale-105"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-saffron-warm text-indigo-midnight">
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">LocalRoots AI</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-24 right-4 z-50 flex h-[520px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-gold-antique/35 bg-indigo-midnight/95 shadow-2xl backdrop-blur-xl sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold-antique/20 bg-indigo-deep/90 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-saffron-warm/20 text-saffron-amber">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ivory">
                    LocalRoots AI Assistant
                  </h3>
                  <p className="text-[10px] text-gold-champagne/80">
                    Customer Discovery · Grounded Cultural Index
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-full p-1 text-sandstone-beige/70 hover:bg-indigo-midnight hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* AI Transparency Notice */}
            <div className="flex items-center gap-2 border-b border-gold-antique/15 bg-saffron-warm/10 px-4 py-2 text-[10px] text-sandstone-beige/90">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-saffron-amber" />
              <span>
                AI-generated guidance is distinguished from verified business
                records and never fabricates ratings or availability.
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-saffron-warm font-medium text-indigo-midnight"
                        : "border border-gold-antique/20 bg-indigo-deep/85 text-ivory/95"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.matchedRegion && onOpenRegion && (
                    <button
                      type="button"
                      onClick={() => onOpenRegion(m.matchedRegion!)}
                      className="mt-1.5 rounded-full border border-gold-antique/35 px-3 py-1 text-[11px] font-semibold text-gold-champagne hover:border-saffron-warm"
                    >
                      Open {m.matchedRegion.geo.name} Dossier →
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Suggested Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-gold-antique/15 px-3 py-2">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendPrompt(p)}
                  className="shrink-0 rounded-full border border-gold-antique/25 bg-indigo-deep px-2.5 py-1 text-[10px] text-sandstone-beige hover:border-saffron-warm hover:text-ivory"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-gold-antique/20 bg-indigo-deep/90 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about places, food, crafts, or cities..."
                className="flex-1 rounded-xl border border-gold-antique/25 bg-indigo-midnight px-3 py-2 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-saffron-warm text-indigo-midnight"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
