import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { SectionLabel } from "@/components/section-label";
import { MotionIn } from "@/components/motion-in";

const stats = [
  { value: "16", label: "deals won at Rooost in 2026 through outbound channels this system built", on: 4 },
  { value: "11 days", label: "median from a new deal to a signed one on those channels", on: 3 },
  {
    value: "12 weeks",
    label: "from scoping to your own person running it",
    on: 5,
  },
];

export function Impact() {
  return (
    <section className="section-y hairline-t">
      <Container>
        <div className="flex flex-col gap-16">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-20 items-end">
            <MotionIn>
              <SectionLabel number="07" label="The impact" />
            </MotionIn>
            <MotionIn>
              <Heading variant="h2" className="max-w-[22ch]">
                The system, in plain numbers.
              </Heading>
            </MotionIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3">
            {stats.map((s, i) => (
              <MotionIn
                key={s.label}
                delay={i * 0.06}
                className={
                  i === 0
                    ? "py-8 md:py-0 hairline-t md:border-t-0"
                    : "py-8 md:py-0 hairline-t md:border-t-0 md:border-l md:border-line md:pl-10"
                }
              >
                <div className="flex flex-col gap-3 md:pr-8">
                  <span className="font-serif text-[clamp(2.75rem,5vw,4.25rem)] leading-[1] tracking-[-0.02em] text-ink">
                    {s.value}
                  </span>
                  <span className="text-[0.78rem] uppercase tracking-[0.18em] text-graphite max-w-[28ch]">
                    {s.label}
                  </span>
                  <span aria-hidden className="mt-2 flex gap-1">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <span
                        key={k}
                        className={
                          k < s.on
                            ? "h-2 flex-1 border-l border-accent last:border-r"
                            : "h-2 flex-1 border-l border-line last:border-r"
                        }
                      />
                    ))}
                  </span>
                </div>
              </MotionIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
