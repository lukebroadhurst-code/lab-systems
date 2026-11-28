import { Figtree, JetBrains_Mono, League_Spartan } from "next/font/google";

export const leagueSpartan = League_Spartan({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export const figtree = Figtree({
  variable: "--font-text",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

// shortcut: kept only until the rebuild removes the last mono labels
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-jetbrains",
  subsets: ["latin"],
  display: "swap",
});
