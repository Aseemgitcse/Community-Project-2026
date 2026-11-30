import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LocalRoots AI — Discover India. One Root at a Time.",
  description:
    "Every Place Has a Story. Every Story Has a Root. Explore India's 28 states and 8 Union Territories, cultural heritage, regional crafts, cuisine, and verified local businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-indigo-midnight text-ivory antialiased selection:bg-saffron-warm/30 selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
