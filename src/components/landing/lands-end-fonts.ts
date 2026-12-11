import { Cormorant_Garamond, Montserrat } from "next/font/google";

export const leDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-le-display",
  display: "swap",
});

export const leSans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-le-sans",
  display: "swap",
});

export const leSiteClassName = `${leDisplay.variable} ${leSans.variable} le-site bg-cream font-sans text-base leading-relaxed text-forest antialiased`;
