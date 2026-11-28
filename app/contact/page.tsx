import type { Metadata } from "next";
import Image from "next/image";
import { MotionIn } from "@/components/motion-in";
import { ContactForm } from "@/components/contact-form";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a 30-minute call with Luke Broadhurst to see whether a LAB Systems build will pay for itself.",
};

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 gap-2 px-3 pb-3 md:grid-cols-12 md:px-4">
      <MotionIn className="tile flex flex-col justify-between gap-8 bg-ink text-paper md:col-span-5 md:min-h-[34rem]">
        <h1 className="t-display max-w-[9ch]">Book a 30-minute call</h1>
        <div className="t-body flex flex-col gap-4">
          <p>
            Tell me who you sell to and what a new client is worth, and I&rsquo;ll tell you
            straight whether a build will pay for itself. If it won&rsquo;t, I&rsquo;ll say so.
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
      <MotionIn delay={0.06} className="tile bg-fog md:col-span-5">
        <h2 className="t-head mb-6">Or leave a note</h2>
        <ContactForm />
      </MotionIn>
      <MotionIn delay={0.1} className="relative min-h-[16rem] overflow-hidden md:col-span-2">
        <Image
          src={`${base}/img/switchboard.jpg`}
          alt="Telephone operators at a switchboard in 1945"
          fill
          sizes="(min-width: 768px) 17vw, 100vw"
          className="photo object-cover object-[30%_40%]"
        />
      </MotionIn>
    </div>
  );
}
