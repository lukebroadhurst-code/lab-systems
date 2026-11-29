import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";
import { CallList, Reply, Handover } from "@/components/board/ui-fragments";

export const metadata: Metadata = {
  title: "How it works",
  description: "What happens in a 12-week LAB Systems build, week by week, and what you need to bring.",
};

const steps = [
  {
    title: "The scoping session",
    when: "Before we start",
    text: "We spend 90 minutes on who you sell to, what a good client looks like and which tools you already have. You leave with a written plan and a fixed price, and the £500 counts towards the build if you go ahead.",
  },
  {
    title: "The list and the CRM",
    when: "Weeks 1 to 3",
    text: "I find the 300 to 500 people you should be talking to and check every one before it goes in. Then I set up your CRM with the stages you actually sell through, so a reply, a call and a deal each have a place to go.",
    ui: <CallList />,
  },
  {
    title: "The words",
    when: "Weeks 4 to 6",
    text: "Before I write a word I listen to a few of your calls, because the way you explain what you do on the phone is nearly always better than anything on your website. You sign off every message before it goes out.",
  },
  {
    title: "Going live together",
    when: "Weeks 7 to 10",
    text: "On Build and launch we switch it on together. I read every reply and sit in on calls, and when something isn't landing we change it while it's running.",
    ui: <Reply />,
  },
  {
    title: "Handing it over",
    when: "Weeks 11 and 12",
    text: "Your person runs it on their own for two weeks while I keep an eye on it. You keep a written running guide and a recorded walkthrough, and the last 30% of the fee is only due once they've done it.",
    ui: <Handover />,
  },
];

const bring = [
  "Someone on your team with a few hours a week to run it after handover.",
  "An hour a week of your own time while it's being built, mostly to sign things off.",
  "A sense of who your best three clients are and why they buy from you.",
  "The budget for your own tools, which I'll price up at the scoping session.",
];

export default function ApproachPage() {
  return (
    <div className="flex flex-col gap-2 mx-auto w-full max-w-[1280px] px-5 pb-4 md:px-8 lg:px-12">
      <section className="grid grid-cols-1 gap-2 lg:grid-cols-12">
      <MotionIn className="flex py-8 lg:pr-12 min-h-[24rem] flex-col justify-between gap-8 lg:col-span-8">
        <h1 className="t-display max-w-[14ch]">A build, week by week</h1>
        <div className="flex flex-col gap-6">
          <div>
            <Button href="https://cal.com/labsystems/30min" size="lg">Book a 30-minute call</Button>
          </div>
          <p className="t-lead max-w-[48ch]">
            Build only stops at week 6 with everything set up and handed over. Build and launch
            carries on to week 12, so you see it working with your own person at the wheel.
          </p>
        </div>
      </MotionIn>
      <MotionIn className="relative min-h-[18rem] overflow-hidden lg:col-span-4">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/switchboard.jpg`}
          alt="Telephone operators at a switchboard in 1945"
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="photo object-cover object-[30%_40%]"
          priority
        />
      </MotionIn>
      </section>

      {steps.map((s, i) => (
        <section key={s.title} className="mt-10 grid grid-cols-1 gap-2 md:grid-cols-12" aria-labelledby={`step-${i}`}>
          <MotionIn className={`flex flex-col justify-center gap-4 py-8 lg:pr-12 ${s.ui ? "md:col-span-7" : "md:col-span-12"}`}>
            <h2 id={`step-${i}`} className="t-head max-w-[18ch]">
              {s.title}
            </h2>
            <p className="t-body max-w-[60ch]">
              <strong>{s.when}.</strong> {s.text}
            </p>
          </MotionIn>
          {s.ui && (
            <MotionIn delay={0.06} className="flex items-center justify-center bg-fog p-6 md:col-span-5">
              {s.ui}
            </MotionIn>
          )}
        </section>
      ))}

      <section className="mt-24 grid grid-cols-1 gap-2 md:grid-cols-12" aria-labelledby="bring-title">
        <MotionIn className="tile flex flex-col gap-6 bg-fog md:col-span-7">
          <h2 id="bring-title" className="t-head">
            What you&rsquo;ll need to bring
          </h2>
          <ul className="t-body flex list-disc flex-col gap-3 pl-5">
            {bring.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </MotionIn>
        <MotionIn delay={0.06} className="tile flex flex-col justify-between gap-6 bg-accent md:col-span-5">
          <h2 className="t-head">After week 12</h2>
          <p className="t-body">
            It&rsquo;s yours, and there&rsquo;s no retainer. If you want me back later for a
            check-up, we&rsquo;ll price that as a separate piece of work.
          </p>
          <div>
            <Button href="https://cal.com/labsystems/30min" variant="dark" size="lg">
              Book a 30-minute call
            </Button>
          </div>
        </MotionIn>
      </section>
    </div>
  );
}
