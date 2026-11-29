import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "About",
  description:
    "Luke Broadhurst has spent 16 years in sales and marketing. Through LAB Systems he builds the sales system for one UK B2B firm at a time.",
};

const points = [
  {
    title: "I've picked up the phone myself",
    text: "My first job in 2010 was cold calling for a software firm, and I later looked after their partners across Europe, which brought in around £500,000 of new revenue. So when I write your call scripts, it's as someone who has had the door shut on him plenty of times and knows what gets a second sentence.",
    bg: "bg-accent",
    span: "lg:col-span-7",
  },
  {
    title: "I've run a firm like yours",
    text: "For four years I ran LeadIn Success, my own business, finding clients for other firms, so I've been the owner who brings in every bit of work and then has to do it as well.",
    bg: "bg-fog",
    span: "lg:col-span-5",
  },
  {
    title: "Your CRM won't scare me",
    text: "I've set up HubSpot and its automations in about half a dozen businesses, from a translation agency to a cyber security start-up. I'll build yours around how you sell, and I'll leave it in a state your team will actually keep up to date.",
    bg: "bg-fog",
    span: "lg:col-span-5",
  },
  {
    title: "I've seen a lot of different buyers",
    text: "Software, cyber security, translation, digital marketing, health tech, and firms that sell into construction. Most of what makes outreach work carries across, and the parts that don't are usually obvious within the first week of calls.",
    bg: "bg-fog",
    span: "lg:col-span-7",
  },
  {
    title: "I use AI where it saves time, and nowhere else",
    text: "In 2025 I spent eight months helping in-house marketing teams work out where AI helps and where it makes things worse. On your build it does the research and the list cleaning, and I write the words myself.",
    bg: "bg-ink text-paper",
    span: "lg:col-span-7",
  },
  {
    title: "It's working right now",
    text: "The sales system I built at the B2B firm where I work today is behind 25 of the 32 deals they've won in 2026.",
    bg: "bg-accent",
    span: "lg:col-span-5",
  },
];

export default function AboutPage() {
  return (
    <div className="grid grid-cols-1 gap-2 mx-auto w-full max-w-[1280px] px-5 pb-4 md:px-8 lg:px-12 lg:grid-cols-12">
      <MotionIn className="flex py-8 lg:pr-12 min-h-[30rem] flex-col justify-between gap-10 lg:col-span-7">
        <h1 className="t-display max-w-[11ch]">One person, one client</h1>
        <div className="flex flex-col gap-6">
          <div>
            <Button href="https://cal.com/labsystems/30min" size="lg">
              Book a 30-minute call
            </Button>
          </div>
          <p className="t-lead max-w-[40ch]">
            I&rsquo;m Luke Broadhurst, and LAB Systems is me. I&rsquo;ve spent 16 years on the
            selling side of B2B firms, and this is the part of it you get when you hire me.
          </p>
        </div>
      </MotionIn>
      <MotionIn className="relative min-h-[28rem] overflow-hidden lg:col-span-5">
        <Image
          src={`${base}/img/luke-broadhurst.jpg`}
          alt="Luke Broadhurst"
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover object-[50%_45%]"
          priority
        />
      </MotionIn>

      <section className="mt-24 grid grid-cols-1 gap-x-16 gap-y-14 lg:col-span-12 lg:grid-cols-2" aria-label="What my background gives you">
        {points.map((p) => (
          <div key={p.title} className="flex flex-col gap-4">
            <h2 className="t-lead font-semibold">{p.title}</h2>
            <p className="t-body max-w-[58ch]">{p.text}</p>
          </div>
        ))}
      </section>


      <MotionIn className="tile mt-24 flex flex-col justify-between gap-8 bg-fog lg:col-span-7 lg:p-12">
        <div className="flex flex-col gap-6">
          <h2 className="t-head">I&rsquo;m also building Kinmova</h2>
          <Image
            src={`${base}/img/kinmova-logo.svg`}
            alt="Kinmova"
            width={669}
            height={73}
            className="h-auto w-[min(22rem,80%)]"
          />
          <p className="t-body max-w-[56ch]">
            It&rsquo;s an app for small studios and clubs, and it started when I was training
            in three places with three different apps. Members get their classes and their
            coach&rsquo;s sets in one week, and the studio can see who&rsquo;s drifting off
            before they cancel.
          </p>
        </div>
        <a
          href="https://kinmova.app"
          className="t-body w-fit font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
          rel="noopener"
        >
          Have a look at kinmova.app
        </a>
      </MotionIn>
      <MotionIn className="tile mt-16 flex flex-col justify-between gap-6 bg-accent lg:mt-24 lg:col-span-5 lg:p-12">
        <h2 className="t-head">Want to see one running?</h2>
        <p className="t-body max-w-[44ch]">
          Book a call and I&rsquo;ll share my screen and show you a live system, so you can
          judge it for yourself before you spend anything.
        </p>
        <div>
          <Button href="https://cal.com/labsystems/30min" variant="dark" size="lg">
            Book a 30-minute call
          </Button>
        </div>
      </MotionIn>
    </div>
  );
}
