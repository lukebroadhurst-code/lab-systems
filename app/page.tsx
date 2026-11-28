import Image from "next/image";
import { Button } from "@/components/button";
import { MotionIn } from "@/components/motion-in";
import { Worth } from "@/components/board/worth";
import { CallList, Reply, Handover } from "@/components/board/ui-fragments";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const won = Array.from({ length: 32 }, (_, i) => i < 25);

const stages = [
  {
    name: "Built",
    when: "Weeks 1 to 6",
    text: "I find the 300 to 500 people you should be talking to and set up your CRM around how you actually sell. Then I write everything that goes out, after listening to how you talk to customers.",
    ui: <CallList />,
    height: "md:h-[30rem]",
    span: "md:col-span-3",
    bg: "bg-fog",
  },
  {
    name: "Launched",
    when: "Weeks 7 to 10",
    text: "We switch it on together. For four weeks I read every reply and sit in on calls with you, and if something isn't landing we change it there and then.",
    ui: <Reply />,
    height: "md:h-[36rem]",
    span: "md:col-span-4",
    bg: "bg-accent",
  },
  {
    name: "Handed over",
    when: "Weeks 11 and 12",
    text: "Your person runs it on their own for the last fortnight. I keep an eye on it from a distance, and they keep a written guide and a recorded walkthrough for when I'm gone.",
    ui: <Handover />,
    height: "md:h-[42rem]",
    span: "md:col-span-5",
    bg: "bg-ink",
  },
];

const plans = [
  { name: "Scoping", price: "£500", cta: "Book a scoping session" },
  { name: "Build only", price: "£4,500", cta: "Ask about Build only" },
  { name: "Build and launch", price: "£10,000", cta: "Ask about Build and launch", pick: true },
];

const rows: [string, string, string, string][] = [
  ["The list and the CRM", "Planned with you", "Set up for you", "Set up for you"],
  ["Emails, LinkedIn and call scripts", "Planned with you", "Written for you", "Written for you"],
  ["Running the first campaign", "Not included", "Not included", "4 weeks, alongside you"],
  ["Training your person", "Not included", "A recorded walkthrough", "Until they run it alone"],
  ["How long it takes", "90 minutes", "6 weeks", "12 weeks"],
  [
    "How you pay",
    "Up front, and it counts towards either build",
    "40% to start, 30% at sign-off, 30% at handover",
    "40% to start, 30% at sign-off, 30% once your person has run it alone for 2 weeks",
  ],
];

const faqs = [
  {
    q: "Do you guarantee meetings?",
    a: "No, and I'd be wary of anyone who does. What I do tie to the result is the last 30% of the fee, which you only pay once your own person has run the system on their own for two weeks.",
  },
  {
    q: "Why only one client at a time?",
    a: "I build every one myself, and if I took on two at once one of you would get half my attention. At this price that wouldn't be fair on either of you.",
  },
  {
    q: "Who actually does the work?",
    a: "Me, Luke Broadhurst. The person you meet on the first call is the one who builds your list and sits in on your calls, and nobody else gets handed your account.",
  },
  {
    q: "What will the software cost me?",
    a: "Your CRM, data and sending tools are bought in your name and billed to you, so they're yours when I leave. I'll tell you what they'll cost at the scoping session, before you commit to anything.",
  },
  {
    q: "Do I need someone to run it afterwards?",
    a: "You do. If there's nobody on your side to pick it up, it stops when I leave, and I'd rather tell you that on the first call than take your money.",
  },
  {
    q: "Which firms is it right for?",
    a: "Firms of 10 to 50 people that sell to other businesses, where a new client is worth £20,000 or more and the owner still brings in most of the work. I won't take on a firm that competes with the business I work in day to day.",
  },
  {
    q: "Can you work with the CRM we already have?",
    a: "If you already use one I'll build inside it where I can, and if you don't, I'll set one up with you during the first week.",
  },
];

export default function HomePage() {
  return (
    <div className="px-4 pb-4">
      {/* First screen: the board */}
      <section className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-12" aria-labelledby="hero-title">
        <MotionIn className="tile flex flex-col justify-between gap-10 bg-ink text-paper md:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[38rem]">
          <h1 id="hero-title" className="t-display max-w-[15ch]">
            We build how you win clients
          </h1>
          <div className="flex flex-col gap-6">
            <p className="t-lead max-w-[38ch]">
              For UK firms of 10 to 50 people who sell to other businesses. I build the
              system that finds your next clients and run the first campaign alongside you,
              then hand it to someone on your team so it keeps going after I&rsquo;ve left.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/contact" size="lg">
                Book a 30-minute call
              </Button>
              <a href="#pricing" className="t-body font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
                See the prices
              </a>
            </div>
          </div>
        </MotionIn>

        <MotionIn delay={0.06} className="tile flex flex-col justify-between gap-6 bg-accent md:order-last md:col-span-2 lg:order-none lg:col-span-5">
          <h2 className="t-head">25 of 32</h2>
          <div className="grid grid-cols-8 gap-1.5" role="img" aria-label="32 squares, 25 filled: 25 of the 32 deals won in 2026">
            {won.map((w, i) => (
              <span key={i} className={w ? "won aspect-square bg-ink" : "aspect-square bg-ink/15"} style={w ? { animationDelay: `${300 + i * 45}ms` } : undefined} />
            ))}
          </div>
          <p className="t-body max-w-[42ch]">
            Of the 32 deals won this year at the firm where I built and run the sales
            system, 25 came through it. I can show you the system on a call.
          </p>
        </MotionIn>

        <MotionIn delay={0.1} className="relative min-h-[16rem] overflow-hidden bg-fog lg:col-span-2">
          <Image
            src={`${base}/img/switchboard.jpg`}
            alt="Telephone operators at a switchboard in 1945"
            fill
            sizes="(min-width: 1024px) 17vw, 50vw"
            className="photo object-cover object-[30%_40%]"
            priority
          />
        </MotionIn>

        <MotionIn delay={0.14} className="tile flex flex-col justify-between gap-4 bg-fog lg:col-span-3">
          <h2 className="t-head">From £4,500</h2>
          <p className="t-body">
            Build only is £4,500. Build and launch is £10,000, and that includes running the
            first campaign with you. Both are fixed before we start.
          </p>
        </MotionIn>
      </section>

      {/* The live thing and the list */}
      <section className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-12" aria-label="What a client is worth">
        <MotionIn delay={0.06} className="relative min-h-[18rem] overflow-hidden md:col-span-3">
          <Image
            src={`${base}/img/card-catalogue.jpg`}
            alt="Drawers of an old card index, each with a handwritten label"
            fill
            sizes="(min-width: 768px) 25vw, 100vw"
            className="photo object-cover"
          />
        </MotionIn>
        <MotionIn className="tile bg-fog md:col-span-5 md:min-h-[26rem]">
          <Worth />
        </MotionIn>
        <MotionIn delay={0.1} className="tile flex flex-col gap-6 bg-fog md:col-span-4">
          <h2 className="t-head">What you get</h2>
          <ul className="t-body flex list-disc flex-col gap-3 pl-5 marker:text-ink">
            <li>A checked list of the 300 to 500 people most likely to buy from you.</li>
            <li>Your CRM set up with the stages you sell through, so every reply and call lands in one place.</li>
            <li>Every email, LinkedIn message and call script written to sound like you.</li>
            <li>A daily call list, so whoever picks up the phone knows who to ring and why.</li>
            <li>A written running guide and a recorded walkthrough to keep.</li>
          </ul>
        </MotionIn>
      </section>

      {/* How it works: tiles that grow */}
      <section className="mt-28 md:mt-40" aria-labelledby="how-title">
        <div className="grid grid-cols-1 items-end gap-2 md:grid-cols-12">
          <MotionIn className="md:col-span-7 md:self-start md:pb-10">
            <h2 id="how-title" className="t-head max-w-[16ch]">
              12 weeks from first call to handover
            </h2>
          </MotionIn>
          <div className="hidden md:col-span-5 md:block" />
          {stages.map((s, i) => (
            <MotionIn key={s.name} delay={i * 0.08} className={`flex flex-col gap-4 ${s.span}`}>
              <div className={`flex items-end justify-center overflow-hidden p-4 md:p-6 ${s.bg} ${s.height}`}>
                {s.ui}
              </div>
              <div className="flex flex-col gap-1 pr-4">
                <h3 className="t-lead font-semibold">
                  {s.name}, {s.when.toLowerCase()}
                </h3>
                <p className="t-body max-w-[46ch]">{s.text}</p>
              </div>
            </MotionIn>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section className="mt-28 grid grid-cols-1 gap-2 md:mt-40 md:grid-cols-12" aria-labelledby="work-title">
        <MotionIn className="flex flex-col justify-end gap-6 py-6 md:col-span-5 md:pr-10">
          <h2 id="work-title" className="t-head max-w-[14ch]">
            Two systems running now
          </h2>
          <p className="t-body max-w-[46ch]">
            I&rsquo;d rather show you one working than describe it, so the first call usually
            ends with me sharing my screen.
          </p>
        </MotionIn>
        <MotionIn className="tile flex flex-col justify-between gap-4 bg-fog md:col-span-4">
          <h3 className="t-head">My day job</h3>
          <p className="t-body">
            At the B2B firm where I work, I built the email, LinkedIn and paid search and the
            call lists the calling team works from. It&rsquo;s behind 25 of the 32 deals they&rsquo;ve
            won in 2026.
          </p>
        </MotionIn>
        <MotionIn className="tile flex flex-col justify-between gap-4 bg-fog md:col-span-3">
          <h3 className="t-head">Matresa</h3>
          <p className="t-body">
            A maternal health platform selling to HR teams at big employers. I built their
            outbound and the plan for winning their first paying customers.
          </p>
        </MotionIn>
        <MotionIn className="relative min-h-[16rem] overflow-hidden md:col-span-12 md:min-h-[24rem]">
          <Image
            src={`${base}/img/leamington-parade.jpg`}
            alt="The Parade in Royal Leamington Spa"
            fill
            sizes="100vw"
            className="photo object-cover object-[50%_60%]"
          />
          <p className="absolute bottom-0 left-0 bg-ink px-4 py-2 t-small text-paper">
            Based in Leamington Spa
          </p>
        </MotionIn>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mt-28 scroll-mt-24 md:mt-40" aria-labelledby="pricing-title">
        <MotionIn>
          <h2 id="pricing-title" className="t-head mb-8">
            What it costs
          </h2>
        </MotionIn>

        <MotionIn className="hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="w-[28%] p-5 align-bottom t-body font-semibold">
                  One client at a time
                </th>
                {plans.map((p) => (
                  <th
                    key={p.name}
                    scope="col"
                    className={`p-5 align-top ${p.pick ? "bg-accent" : ""}`}
                  >
                    <span className="block t-lead font-semibold">{p.name}</span>
                    <span className="mt-2 block t-head">{p.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r[0]} className={i % 2 === 0 ? "bg-fog" : ""}>
                  <th scope="row" className="p-5 align-top t-body font-semibold">
                    {r[0]}
                  </th>
                  {r.slice(1).map((cell, j) => (
                    <td
                      key={j}
                      className={`p-5 align-top t-body ${plans[j].pick ? (i % 2 === 0 ? "bg-[#ecd70f]" : "bg-accent") : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-5" />
                {plans.map((p) => (
                  <td key={p.name} className={`p-5 ${p.pick ? "bg-accent" : ""}`}>
                    <Button href="/contact" variant={p.pick ? "dark" : "primary"}>
                      {p.cta}
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </MotionIn>

        <div className="flex flex-col gap-2 md:hidden">
          {plans.map((p, j) => (
            <div key={p.name} className={`tile flex flex-col gap-4 ${p.pick ? "bg-accent" : "bg-fog"}`}>
              <h3 className="t-lead font-semibold">{p.name}</h3>
              <p className="t-head -mt-2">{p.price}</p>
              <dl className="flex flex-col gap-3">
                {rows.map((r) => (
                  <div key={r[0]}>
                    <dt className="t-small">{r[0]}</dt>
                    <dd className="t-body font-semibold">{r[j + 1]}</dd>
                  </div>
                ))}
              </dl>
              <Button href="/contact" variant={p.pick ? "dark" : "primary"} className="w-full">
                {p.cta}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-12">
          <div className="tile flex flex-col justify-between gap-6 bg-ink text-paper md:col-span-7">
            <div className="flex flex-col gap-3">
              <h3 className="t-lead font-semibold">Just need a hand with one thing?</h3>
              <p className="t-head">Power hour, £195</p>
            </div>
            <p className="t-body max-w-[52ch]">
              An hour with me on whatever&rsquo;s stuck in your sales, whether that&rsquo;s a CRM
              nobody trusts or emails that never get a reply. Book one, or book a few.
            </p>
            <div>
              <Button href="/contact">Book a power hour</Button>
            </div>
          </div>
          <p className="t-body flex items-end py-6 md:col-span-5 md:px-7">
            Software and data are bought in your name and billed to you directly. There&rsquo;s
            no retainer, and nothing carries on after handover unless you ask for it.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-28 grid grid-cols-1 gap-8 md:mt-40 md:grid-cols-12 md:gap-2" aria-labelledby="faq-title">
        <div className="md:col-span-4">
          <h2 id="faq-title" className="t-head md:sticky md:top-28">
            Fair questions
          </h2>
        </div>
        <div className="flex flex-col gap-2 md:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} name="faq" className="faq group bg-fog open:bg-accent">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 t-lead font-semibold">
                {f.q}
                <span aria-hidden className="relative block h-4 w-4 shrink-0">
                  <span className="absolute left-0 top-1/2 h-[3px] w-4 -translate-y-1/2 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-ink transition-transform duration-300 group-open:rotate-90" />
                </span>
              </summary>
              <p className="max-w-[52ch] px-6 pb-6 t-body">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Close */}
      <section className="mt-28 grid grid-cols-1 gap-2 md:mt-40 md:grid-cols-12" aria-labelledby="cta-title">
        <div className="hidden bg-ink md:col-span-2 md:block" />
        <MotionIn className="tile flex min-h-[22rem] flex-col justify-center gap-6 bg-accent md:col-span-8 md:px-12">
          <h2 id="cta-title" className="t-head max-w-[18ch]">
            Start with a 30-minute call
          </h2>
          <p className="t-body max-w-[52ch]">
            Tell me who you sell to and what a client is worth to you, and I&rsquo;ll tell you
            straight whether this will pay for itself.
          </p>
          <div>
            <Button href="/contact" variant="dark" size="lg">
              Book a 30-minute call
            </Button>
          </div>
        </MotionIn>
        <div className="relative hidden overflow-hidden md:col-span-2 md:block">
          <Image
            src={`${base}/img/card-catalogue.jpg`}
            alt=""
            fill
            sizes="17vw"
            className="photo object-cover object-left"
          />
        </div>
      </section>
    </div>
  );
}
