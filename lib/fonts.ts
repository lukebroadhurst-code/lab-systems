import localFont from "next/font/local";

// Self-hosted (latin subset from Google Fonts) because next/font/google
// failed intermittently on CI with "queries have exactly one entry".
export const leagueSpartan = localFont({
  src: [{ path: "../app/fonts/league-spartan-latin.woff2", weight: "700", style: "normal" }],
  variable: "--font-display",
  display: "swap",
});

export const figtree = localFont({
  src: [{ path: "../app/fonts/figtree-latin.woff2", weight: "300 900", style: "normal" }],
  variable: "--font-text",
  display: "swap",
});
