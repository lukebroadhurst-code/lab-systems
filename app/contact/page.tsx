import type { Metadata } from "next";
import { MotionIn } from "@/components/motion-in";
import { ContactForm } from "@/components/contact-form";
import { CalEmbed } from "@/components/cal-embed";


export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a 30-minute call with Luke Broadhurst to see whether a LAB Systems build will pay for itself.",
};

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 gap-2 mx-auto w-full max-w-[1280px] px-5 pb-4 md:px-8 lg:px-12 lg:grid-cols-12">
      <MotionIn className="flex flex-col gap-8 py-8 lg:col-span-7 lg:pr-12">
        <h1 className="t-display max-w-[11ch]">Book a 30-minute call</h1>
        <CalEmbed calLink="labsystems/30min" namespace="call30" />
        <div className="t-body flex flex-col gap-4">
          <p>
            If you&rsquo;d rather have a £195 power hour on one problem,{" "}
            <a href="https://cal.com/labsystems/power-hour" target="_blank" rel="noopener" className="font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
              book it here
            </a>
            . If none of the times suit you, email{" "}
            <a
              href="mailto:hello@wearelabsystems.com"
              className="font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
            >
              hello@wearelabsystems.com
            </a>{" "}
            and I&rsquo;ll find one.
          </p>
        </div>
      </MotionIn>
      <MotionIn delay={0.06} className="tile flex flex-col gap-8 self-start bg-fog lg:col-span-5 lg:mt-8">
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
