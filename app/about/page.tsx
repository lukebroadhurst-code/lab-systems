import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "About",
  description: "Luke Broadhurst builds sales systems for one UK B2B firm at a time, from Leamington Spa.",
};

export default function AboutPage() {
  return (
    <div className="grid grid-cols-1 gap-2 px-3 pb-3 md:grid-cols-12 md:px-4">
      <MotionIn className="tile flex min-h-[30rem] flex-col justify-between gap-10 bg-ink text-paper md:col-span-7">
        <h1 className="t-display max-w-[11ch]">One person, one client</h1>
        <p className="t-lead max-w-[40ch]">
          I&rsquo;m Luke Broadhurst, and LAB Systems is me. I build the sales system for one
          firm at a time, from Leamington Spa.
        </p>
      </MotionIn>
      <MotionIn delay={0.06} className="relative min-h-[20rem] overflow-hidden md:col-span-5">
        <Image
          src={`${base}/img/leamington-parade.jpg`}
          alt="The Parade in Royal Leamington Spa"
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          className="photo object-cover"
          priority
        />
      </MotionIn>

      <MotionIn className="tile flex flex-col gap-6 bg-fog md:col-span-7">
        <h2 className="t-head">How I got here</h2>
        <div className="t-body flex max-w-[62ch] flex-col gap-5">
          <p>
            I spent more than ten years building my own names in music and events, where a
            crowd lets you know very quickly whether you&rsquo;ve got it right. When I moved into
            sales and marketing I took that with me, and I&rsquo;ve since worked on paid search,
            CRMs, cold outreach, pricing and pitches for firms in construction,
            infrastructure, recruitment and logistics.
          </p>
          <p>
            The system I&rsquo;m proudest of runs at Rooost, a workforce accommodation company
            in Leamington Spa, where I built the email, LinkedIn, paid search and the call
            lists their calling team works from. It sits behind 25 of the 32 deals they won in
            2026, and LAB Systems exists because other firms kept asking me to build them the
            same thing.
          </p>
          <p>
            I keep it to one client at a time so that whoever hires me gets all of my
            attention, and I don&rsquo;t take on firms that compete with Rooost.
          </p>
        </div>
      </MotionIn>
      <MotionIn delay={0.06} className="tile flex flex-col justify-between gap-6 bg-accent md:col-span-5">
        <h2 className="t-head">Want to see one running?</h2>
        <p className="t-body max-w-[44ch]">
          Book a call and I&rsquo;ll show you a live system, so you can judge it for yourself
          before you spend anything.
        </p>
        <div>
          <Button href="/contact" variant="dark" size="lg">
            Book a 30-minute call
          </Button>
        </div>
      </MotionIn>
    </div>
  );
}
