import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          midnight: "#0B1020",
          deep: "#121933",
          velvet: "#1B2447",
        },
        saffron: {
          warm: "#E07A22",
          amber: "#F29D4B",
          glow: "#F9C784",
        },
        terracotta: {
          DEFAULT: "#C2593F",
          clay: "#9E412C",
          blush: "#E59882",
        },
        sandstone: {
          beige: "#E8D9C0",
          warm: "#D6BE9B",
          dusk: "#B89A71",
        },
        emerald: {
          rich: "#15614B",
          forest: "#0D4434",
          jade: "#2A8C6D",
        },
        gold: {
          antique: "#C9A24D",
          burnished: "#A67C2E",
          champagne: "#EAD49B",
        },
        ivory: {
          DEFAULT: "#FAF6EE",
          muted: "#EFE7D8",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "radial-midnight":
          "radial-gradient(ellipse at center, #1B2447 0%, #0B1020 75%)",
        "gold-sheen":
          "linear-gradient(135deg, #EAD49B 0%, #C9A24D 50%, #A67C2E 100%)",
      },
      boxShadow: {
        editorial: "0 24px 60px -15px rgba(5, 8, 18, 0.55)",
        card: "0 18px 40px -12px rgba(11, 16, 32, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
