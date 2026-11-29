"use client";

import { useEffect } from "react";

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
};

// Cal.com's inline embed (from their embed snippet). It sizes the calendar to its content.
export function CalEmbed({ calLink, namespace }: { calLink: string; namespace: string }) {
  useEffect(() => {
    const w = window as unknown as { Cal?: CalFn };
    if (!w.Cal) {
      /* eslint-disable */
      (function (C: any, A: string, L: string) {
        const p = function (a: any, ar: any) { a.q.push(ar); };
        const d = C.document;
        C.Cal = C.Cal || function () {
          const cal = C.Cal; const ar = arguments;
          if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
          if (ar[0] === L) {
            const api: any = function () { p(api, arguments); };
            const ns = ar[1]; api.q = api.q || [];
            if (typeof ns === "string") { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ["initNamespace", ns]); } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
      })(window, "https://app.cal.com/embed/embed.js", "init");
      /* eslint-enable */
    }
    const Cal = w.Cal as CalFn;
    Cal("init", namespace, { origin: "https://app.cal.com" });
    const api = Cal.ns![namespace];
    api("inline", {
      elementOrSelector: `#cal-${namespace}`,
      calLink,
      config: { layout: "month_view", theme: "light" },
    });
    api("ui", {
      theme: "light",
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#0d2a1c" } },
    });
  }, [calLink, namespace]);

  return (
    <div id={`cal-${namespace}`} className="w-full min-h-[34rem] overflow-auto bg-paper">
      <noscript>
        <a href={`https://cal.com/${calLink}`}>Book on Cal.com</a>
      </noscript>
    </div>
  );
}
