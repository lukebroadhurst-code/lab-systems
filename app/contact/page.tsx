import type { Metadata } from "next";
import { MotionIn } from "@/components/motion-in";
import { Button } from "@/components/button";
import { ContactForm } from "@/components/contact-form";


export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a 30-minute call with Luke Broadhurst to see whether a LAB Systems build will pay for itself.",
};

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 gap-2 mx-auto w-full max-w-[1280px] px-5 pb-4 md:px-8 lg:px-12 lg:grid-cols-12">
      <MotionIn className="flex py-8 lg:pr-12 flex-col justify-between gap-8 lg:col-span-7 lg:min-h-[34rem]">
        <h1 className="t-display max-w-[11ch]">Book a 30-minute call</h1>
        <div className="t-body flex flex-col gap-4">
          <div>
            <Button href="https://cal.com/labsystems/30min" size="lg">Pick a time</Button>
          </div>
          <p>
            Tell me who you sell to and what a new client is worth, and I&rsquo;ll tell you
            straight whether a build will pay for itself. If you&rsquo;d rather have a £195 power
            hour on one problem,{" "}
            <a href="https://cal.com/labsystems/power-hour" target="_blank" rel="noopener" className="font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
              book it here
            </a>
            .
          </p>
          <p>
            Or email{" "}
            <a
              href="mailto:hello@wearelabsystems.com"
              className="font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
            >
              hello@wearelabsystems.com
            </a>{" "}
            with two or three times that suit you, and I&rsquo;ll confirm one.
          </p>
        </div>
      </MotionIn>
      <MotionIn delay={0.06} className="tile flex flex-col gap-8 bg-fog lg:col-span-5">
        <div className="flex flex-col gap-3">
          <h2 className="t-lead font-semibold">What happens on the call</h2>
          <p className="t-body">
            We talk about who you sell to, what a new client is worth to you and how work
            comes in at the moment. If a build would pay for itself I&rsquo;ll say which one
            and why, and if it wouldn&rsquo;t, I&rsquo;ll tell you that instead.
          </p>
        </div>
        <h2 className="t-lead font-semibold">Or leave a note</h2>
        <ContactForm />
      </MotionIn>
    </div>
  );
}
