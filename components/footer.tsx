import Link from "next/link";
import { Wordmark } from "./wordmark";

const links = [
  { href: "/approach", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Book a call" },
];

const credits = [
  { text: "Switchboard, 1945, US Signal Corps, public domain", href: "https://commons.wikimedia.org/wiki/File:WAC_telephone_operators_operate_the_Victory_switchboard_during_the_Potsdam_Conference_in_their_headquarters_in..._-_NARA_-_199007.jpg" },
  { text: "Card catalogue by Stuart Caie, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:2009_3962573662_card_catalog.jpg" },
  { text: "The Parade, Leamington Spa by Vauxford, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:The_Parade,_Leamington_Spa_(1).jpg" },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-ink pb-6 pt-4 text-paper md:mt-24">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12">
      <div className="pt-8">
        <Wordmark size="lg" tone="paper" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <nav aria-label="Footer" className="md:col-span-6">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 t-body">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-2 t-body md:col-span-6">
          <a href="mailto:hello@wearelabsystems.com" className="font-semibold underline decoration-accent decoration-2 underline-offset-[6px] w-fit">
            hello@wearelabsystems.com
          </a>
          <p>Leamington Spa, Warwickshire</p>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 t-small text-paper/80 md:flex-row md:justify-between">
        <p>© 2026 LAB Systems, run by Luke Broadhurst</p>
        <p>
          Photos:{" "}
          {credits.map((c, i) => (
            <span key={c.href}>
              <a href={c.href} className="underline underline-offset-4" rel="noopener">
                {c.text}
              </a>
              {i < credits.length - 1 ? "; " : ""}
            </span>
          ))}
        </p>
      </div>
      </div>
    </footer>
  );
}
