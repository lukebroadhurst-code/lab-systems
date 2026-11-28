import type { Metadata } from "next";
import { figtree, jetbrainsMono, leagueSpartan } from "@/lib/fonts";
import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wearelabsystems.com"),
  title: {
    default:
      "LAB Systems | Revenue systems and AI infrastructure for the UK mid-market",
    template: "%s, LAB Systems",
  },
  description:
    "A working way to win new clients for UK B2B firms: built in your CRM, run with you for the first campaign, then handed to your own person. 12 weeks, fixed fee, one client at a time.",
  openGraph: {
    title:
      "LAB Systems | Revenue systems and AI infrastructure for the UK mid-market",
    description:
      "A working way to win new clients for UK B2B firms: built in your CRM, run with you for the first campaign, then handed to your own person. 12 weeks, fixed fee, one client at a time.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${leagueSpartan.variable} ${figtree.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
