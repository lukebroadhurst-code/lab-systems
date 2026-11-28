import type { Metadata } from "next";
import { figtree, leagueSpartan } from "@/lib/fonts";
import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wearelabsystems.com"),
  title: {
    default:
      "LAB Systems | Sales systems for UK B2B firms, built and handed over",
    template: "%s, LAB Systems",
  },
  description:
    "A working way to win new clients for UK B2B firms: built in your CRM, run with you for the first campaign, then handed to your own person. 12 weeks, fixed fee, one client at a time.",
  openGraph: {
    title:
      "LAB Systems | Sales systems for UK B2B firms, built and handed over",
    description:
      "A working way to win new clients for UK B2B firms: built in your CRM, run with you for the first campaign, then handed to your own person. 12 weeks, fixed fee, one client at a time.",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "LAB Systems: I build how you win clients" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${leagueSpartan.variable} ${figtree.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
