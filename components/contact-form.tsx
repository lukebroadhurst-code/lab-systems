"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type State = "idle" | "submitting" | "done" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "submitting") return;

    const fd = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Discovery call");
    const body = encodeURIComponent(
      [
        `Name: ${fd.get("name") ?? ""}`,
        `Company: ${fd.get("company") ?? ""}`,
        `Email: ${fd.get("email") ?? ""}`,
        "",
        `${fd.get("prompt") ?? ""}`,
      ].join("\n"),
    );
    window.location.href = `mailto:hello@wearelabsystems.com?subject=${subject}&body=${body}`;
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="pt-2" role="status">
        <p className="text-[1.0625rem] text-ink">
          Your email client should have opened with the message ready to send.
          If not, write to{" "}
          <a
            href="mailto:hello@wearelabsystems.com"
            className="underline decoration-accent decoration-2 underline-offset-[6px]"
          >
            hello@wearelabsystems.com
          </a>{" "}
          directly.
        </p>
      </div>
    );
  }

  const fieldBase =
    "h-12 w-full border-2 border-transparent bg-paper px-4 text-[1.0625rem] text-ink placeholder:text-graphite placeholder:opacity-70 focus:border-ink focus:outline-none transition-colors";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="t-small font-semibold text-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            className={fieldBase}
            placeholder="Your name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-company"
            className="t-small font-semibold text-ink"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            required
            autoComplete="organization"
            className={fieldBase}
            placeholder="Company name"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="t-small font-semibold text-ink"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldBase}
          placeholder="you@company.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-prompt"
          className="t-small font-semibold text-ink"
        >
          What&rsquo;s prompting this?
        </label>
        <textarea
          id="contact-prompt"
          name="prompt"
          required
          rows={5}
          className={cn(
            fieldBase,
            "h-auto min-h-[140px] py-3 leading-[1.55] resize-y",
          )}
          placeholder="Who you sell to, and what a new client is worth to you."
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "submitting"}
          className="h-12 px-6 bg-accent text-ink text-[1rem] font-semibold transition-colors duration-200 hover:bg-ink hover:text-accent disabled:opacity-60"
        >
          {state === "submitting" ? "Sending" : "Send"}
        </button>

        {state === "error" && (
          <p role="alert" className="text-[0.95rem] font-semibold text-ink">
            Something went wrong. Please try again or email us directly.
          </p>
        )}
      </div>
    </form>
  );
}
