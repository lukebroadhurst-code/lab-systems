import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Work",
  description: "The sales systems Luke Broadhurst has built, what each firm needed and what he set up.",
};

const cases = [
  {
    name: "My day job",
    what: "A UK firm that sells to other businesses, where I built the sales system and still run it.",
    problem:
      "New work came through relationships and referrals, which is fine until the person holding them moves on. They needed new conversations every week that didn't depend on a couple of people's address books.",
    built: [
      "Paid search that catches firms who are already looking.",
      "Cold email and LinkedIn aimed at firms with work starting soon.",
      "A daily call list for the calling team, built from public tender data.",
      "HubSpot set up so every reply and call ends up in one place.",
    ],
    result: "It's behind 25 of the 32 deals they've won in 2026.",
    bg: "bg-accent",
  },
  {
    name: "Matresa",
    what: "A maternal health platform, developed with Warwick University, that sells to HR and wellbeing leaders at large UK employers.",
    problem:
      "Enterprise HR deals take months and the app had a launch date, so they needed to be talking to the right buyers well before go-live, with something a small founding team could keep running.",
    built: [
      "A target list ranked by each employer's own gender pay gap figures, so the first email could quote a number the firm had published itself.",
      "Cold email on separate sending domains, with LinkedIn picking up after the emails.",
      "HubSpot with two pipelines and clear rules for moving between them.",
      "A plan for their first paying customers, written up in their own brand.",
    ],
    result: "It went live ahead of their August 2026 launch.",
    bg: "bg-fog",
  },
];

export default function WorkPage() {
  return (
    <div className="flex flex-col gap-2 mx-auto w-full max-w-[1280px] px-5 pb-4 md:px-8 lg:px-12">
      <section className="grid grid-cols-1 gap-2 md:grid-cols-12">
        <MotionIn className="flex py-8 lg:pr-12 min-h-[24rem] flex-col justify-between gap-8 md:col-span-8">
          <h1 className="t-display max-w-[12ch]">Work that&rsquo;s running</h1>
          <div className="flex flex-col gap-6">
          <div>
              <Button href="https://cal.com/labsystems/30min" size="lg">Book a 30-minute call</Button>
            </div>
            <p className="t-lead max-w-[44ch]">
              One runs at the firm I work for, and the other I built for a health start-up
              that sells to big employers.
            </p>
          </div>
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
          <MotionIn delay={0.06} className="flex flex-col gap-4 py-6 md:col-span-4 md:px-4">
            <h3 className="t-lead font-semibold">What they needed</h3>
            <p className="t-body">{c.problem}</p>
            <p className="t-body font-semibold">{c.result}</p>
          </MotionIn>
          <MotionIn delay={0.1} className="flex flex-col gap-4 py-6 md:col-span-4 md:px-4">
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
        <Button href="https://cal.com/labsystems/30min" variant="dark" size="lg">
          Book a 30-minute call
        </Button>
      </MotionIn>
    </div>
  );
}
