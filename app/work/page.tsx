import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Work",
  description: "The sales systems Luke Broadhurst has built for Rooost, Matresa and Ideal Edge, and what each one does.",
};

const cases = [
  {
    name: "Rooost",
    what: "Workforce accommodation for construction and infrastructure firms, housing the crews who build the country's big projects.",
    problem:
      "New work came through relationships and referrals, which is fine until the person holding them moves on. They needed a steady flow of new conversations that didn't depend on a couple of people's address books.",
    built: [
      "Paid search bringing in firms that are already looking.",
      "Cold email and LinkedIn into contractors with live projects.",
      "Call lists and a daily routine for the calling team, fed from tender and project data.",
      "HubSpot set up with clear stages, so every reply and call ends up in one place.",
    ],
    result: "25 of the 32 deals Rooost won in 2026 came through this system.",
    bg: "bg-accent",
  },
  {
    name: "Matresa",
    what: "A maternal health platform, developed with Warwick University, that sells to HR and wellbeing leaders at large UK employers.",
    problem:
      "Enterprise HR deals take months and the app had a launch date. They needed conversations with the right buyers before go-live, and something a small founding team could keep running.",
    built: [
      "A target list ranked by each employer's own gender pay gap figures, so the first email could quote a number the firm had published itself.",
      "Cold email on separate sending domains, with LinkedIn following up after the emails.",
      "HubSpot with two pipelines and clear rules for moving between them.",
      "A plan for their first paying customers, written up in their own brand.",
    ],
    result: "The system went live ahead of their August 2026 launch.",
    bg: "bg-fog",
  },
  {
    name: "Ideal Edge",
    what: "People-performance software for UK employers, from a two-person team in Leamington Spa.",
    problem:
      "Every deal so far had come from the founder's own network, and they needed a way to reach buyers they didn't already know before that ran out.",
    built: [
      "A target list ranked by how fast each firm is hiring, read from the jobs they advertise.",
      "Cold email on separate sending domains, with LinkedIn following up after the emails.",
      "HubSpot set up so a reply and a real deal never get mixed up.",
      "Founding-customer pricing, written up in their own brand.",
    ],
    result: "Built in 2026 for a team of two to run without an agency.",
    bg: "bg-fog",
  },
];

export default function WorkPage() {
  return (
    <div className="flex flex-col gap-2 px-3 pb-3 md:px-4">
      <section className="grid grid-cols-1 gap-2 md:grid-cols-12">
        <MotionIn className="tile flex min-h-[24rem] flex-col justify-between gap-8 bg-ink text-paper md:col-span-8">
          <h1 className="t-display max-w-[12ch]">Systems that are running now</h1>
          <p className="t-lead max-w-[44ch]">
            Three firms, three builds, each one still in use. Here&rsquo;s what they needed and
            what I set up.
          </p>
        </MotionIn>
        <MotionIn delay={0.06} className="relative min-h-[18rem] overflow-hidden md:col-span-4">
          <Image
            src={`${base}/img/card-catalogue.jpg`}
            alt="Drawers of an old card index, each with a handwritten label"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="photo object-cover"
            priority
          />
        </MotionIn>
      </section>

      {cases.map((c) => (
        <section key={c.name} className="grid grid-cols-1 gap-2 md:grid-cols-12" aria-labelledby={`case-${c.name}`}>
          <MotionIn className={`tile flex flex-col justify-between gap-6 md:col-span-4 ${c.bg}`}>
            <h2 id={`case-${c.name}`} className="t-head">
              {c.name}
            </h2>
            <p className="t-body">{c.what}</p>
          </MotionIn>
          <MotionIn delay={0.06} className="tile flex flex-col gap-4 bg-fog md:col-span-4">
            <h3 className="t-lead font-semibold">What they needed</h3>
            <p className="t-body">{c.problem}</p>
            <p className="t-body font-semibold">{c.result}</p>
          </MotionIn>
          <MotionIn delay={0.1} className="tile flex flex-col gap-4 bg-fog md:col-span-4">
            <h3 className="t-lead font-semibold">What I built</h3>
            <ul className="t-body flex list-disc flex-col gap-2 pl-5">
              {c.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </MotionIn>
        </section>
      ))}

      <MotionIn className="tile flex flex-col items-start gap-6 bg-accent md:flex-row md:items-center md:justify-between">
        <h2 className="t-head max-w-[18ch]">Want yours built next?</h2>
        <Button href="/contact" variant="dark" size="lg">
          Book a 30-minute call
        </Button>
      </MotionIn>
    </div>
  );
}
