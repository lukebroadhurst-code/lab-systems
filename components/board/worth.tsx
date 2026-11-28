"use client";

import { useId, useState } from "react";

const BUILD = 4500;
const LAUNCH = 10000;

function times(value: number, price: number) {
  if (value >= price) {
    const n = Math.floor(value / price);
    return n === 1 ? "pays for it once over" : `pays for it ${n} times over`;
  }
  const need = Math.ceil(price / value);
  return `takes ${need} new clients to pay for it`;
}

export function Worth() {
  const id = useId();
  const [raw, setRaw] = useState("20000");
  const value = Math.max(0, Number(raw.replace(/[^0-9]/g, "")) || 0);

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-col gap-4">
        <h2 className="t-head">What&rsquo;s one client worth?</h2>
        <label htmlFor={id} className="t-body">
          Type what a new client spends with you in a year.
        </label>
        <div className="flex items-center bg-paper">
          <span className="pl-4 t-lead font-semibold" aria-hidden>
            £
          </span>
          <input
            id={id}
            inputMode="numeric"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            className="h-14 w-full bg-transparent px-2 t-lead font-semibold text-ink outline-none focus-visible:outline-2 focus-visible:outline-ink"
          />
        </div>
      </div>
      <output htmlFor={id} aria-live="polite" className="t-lead block">
        {value > 0 ? (
          <>
            At £{value.toLocaleString("en-GB")}, one new client{" "}
            <strong>{times(value, LAUNCH)}</strong> on Build and launch, and{" "}
            <strong>{times(value, BUILD)}</strong> on Build only.
          </>
        ) : (
          "Put in a number and I'll show you how many new clients pay for each build."
        )}
      </output>
    </div>
  );
}
