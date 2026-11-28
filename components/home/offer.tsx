import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { SectionLabel } from "@/components/section-label";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";
import { CornerTicks } from "@/components/corner-ticks";

const options = [
  {
    name: "Scoping session",
    price: "£500",
    detail: "90 minutes on who to target and what to build. Counted towards either build.",
  },
  {
    name: "Build only",
    price: "£4,500",
    detail: "The list, the CRM, the email and LinkedIn outreach, and a calling routine with scripts and a daily call list, set up in your accounts and handed over with a recorded walkthrough.",
  },
  {
    name: "Build and launch",
    price: "£10,000",
    detail: "Everything in Build only, plus 4 weeks running the first campaign with you, sitting in on calls, and training your person until they run it alone.",
  },
];

export function Offer() {
  return (
    <section id="pricing" className="section-y hairline-t bg-fog scroll-mt-20">
      <Container>
        <div className="flex flex-col gap-12">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-20 items-end">
            <MotionIn>
              <SectionLabel number="09" label="Pricing" />
            </MotionIn>
            <MotionIn>
              <div className="flex flex-col gap-3">
                <Heading variant="h2" className="max-w-[24ch]">
                  3 fixed prices. One client at a time.
                </Heading>
                <p className="text-[1.0625rem] leading-[1.55] text-graphite">
                  40% to start, 30% when the build is approved, 30% once your
                  person has run it alone for 2 weeks. No retainer.
                </p>
              </div>
            </MotionIn>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {options.map((o, i) => (
              <MotionIn key={o.name} delay={i * 0.06}>
                <article className="relative flex h-full flex-col gap-4 bg-paper p-8 md:p-10 border border-line rounded-[4px]">
                  <CornerTicks />
                  <Heading variant="h3" as="h3">
                    {o.name}
                  </Heading>
                  <span className="font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1] text-ink">
                    {o.price}
                  </span>
                  <p className="text-[1.0625rem] leading-[1.55] text-graphite">
                    {o.detail}
                  </p>
                </article>
              </MotionIn>
            ))}
          </div>

          <MotionIn>
            <Button href="/contact" size="lg">
              Book a 30-minute call
            </Button>
          </MotionIn>
        </div>
      </Container>
    </section>
  );
}
