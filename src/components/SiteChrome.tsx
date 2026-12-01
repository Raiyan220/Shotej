import {
  ArrowRight,
  Camera,
  Handshake,
  Hourglass,
  Info,
  ScanSearch,
  Sprout,
} from "lucide-react";
import { MOCKUP_BADGE_TEXT } from "@/data/mockData";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-9 w-9 place-items-center rounded-lg ${
          light ? "bg-white/10 text-brand-200" : "bg-brand-700 text-white"
        }`}
      >
        <Sprout className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold tracking-tight ${
            light ? "text-white" : "text-brand-900"
          }`}
        >
          NajjoDam
        </span>
        <span
          className={`text-[11px] ${light ? "block text-brand-200" : "hidden text-stone-500 sm:block"}`}
        >
          ন্যায্যদাম · Fair price for fresh produce
        </span>
      </span>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      {/* Required honesty notice for the Round 1 static submission */}
      <div className="bg-stone-900 text-stone-200">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 text-xs sm:px-6">
          <Info className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <p>
            <span className="font-medium text-white">Prototype:</span> {MOCKUP_BADGE_TEXT}. All
            results and prices on this page are simulated.
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-stone-200 bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 lg:flex">
            {[
              ["#problem", "Problem"],
              ["#how", "Solution"],
              ["#demo", "Demo"],
              ["#market", "Market"],
              ["#impact", "Impact"],
              ["#business", "Business"],
              ["#technology", "Technology"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-brand-800">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#demo"
            className="whitespace-nowrap rounded-lg bg-brand-700 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-800"
          >
            Try the demo
          </a>
        </div>
      </header>
    </>
  );
}

const HERO_STATS = [
  { value: "20–44%", label: "of fruit and vegetables are lost after harvest in Bangladesh" },
  { value: "<2%", label: "of farm transport is refrigerated" },
  { value: "0", label: "sensors needed: just an ordinary phone camera" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60rem 30rem at 85% -10%, rgba(141,186,151,.35), transparent 60%), radial-gradient(40rem 25rem at -10% 110%, rgba(232,181,46,.18), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap gap-2 text-xs font-medium">
            <span className="rounded-full bg-white/10 px-3 py-1 text-white ring-1 ring-inset ring-white/20">
              Aethermind 2026
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-white ring-1 ring-inset ring-white/20">
              Track 01 · Agritech
            </span>
            <span className="rounded-full bg-[#BF8B2E] px-3 py-1 text-white">
              UN SDG Target 12.3 · halve food loss
            </span>
          </div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-brand-200">
            For collection hubs and produce buyers in Bangladesh
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Know how long a crate will stay fresh, and who should buy it before it spoils.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
            A hub agent takes three photos of a crate with an ordinary phone. NajjoDam grades the
            produce, estimates how many hours it has left, and finds the buyer who pays the most
            after transport. Farmers stop panic-selling at a loss.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-sm hover:bg-brand-50"
            >
              Try the demo <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#impact"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 hover:bg-white/10"
            >
              See the impact
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-6">
          <dl className="divide-y divide-white/10 rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
            {HERO_STATS.map((s) => (
              <div key={s.value} className="flex items-baseline gap-4 px-6 py-5">
                <dt className="w-32 shrink-0 whitespace-nowrap font-display text-3xl font-semibold text-white">
                  {s.value}
                </dt>
                <dd className="text-sm leading-snug text-brand-100">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-brand-300">
            Source: Innovision Consulting / Embassy of the Kingdom of the Netherlands, Agro-Logistics
            System Mapping of Bangladesh (Feb 2026).
          </p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: Camera,
    title: "Photograph the crate",
    body: "Three live photos: the top, the middle, and a random handful. This stops the trick of putting good fruit on top.",
  },
  {
    icon: ScanSearch,
    title: "Grade the produce",
    body: "The phone checks the photos and gives a quality grade (A, B or C) and a freshness score out of 100.",
  },
  {
    icon: Hourglass,
    title: "Estimate time left",
    body: "Using the weather forecast and how the crate is kept, it estimates how many hours until the produce spoils.",
  },
  {
    icon: Handshake,
    title: "Match the best buyer",
    body: "Buyers who can receive it in time are ranked by what they pay after transport. A QR certificate goes with the crate.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
            How it works
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-stone-900">
            Four steps at the market, in under a minute
          </h2>
          <p className="mt-3 text-stone-600">
            Farmers don&apos;t need a smartphone. The hub agent does the scan, and the farmer gets
            an SMS in Bangla with the price offered.
          </p>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-stone-200 p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-semibold text-stone-200">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-semibold text-stone-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
            Grading, shelf-life estimates and buyer matching for tomato, banana and guava. Mango
            joins in Phase 2 for the summer season.
          </p>
        </div>
        <div className="text-sm">
          <h4 className="font-semibold text-white">Data sources</h4>
          <ul className="mt-3 space-y-2 text-brand-200">
            <li>Innovision Consulting / EKN, Agro-Logistics Mapping (2026)</li>
            <li>IFPRI / BAU value-chain loss study (2024)</li>
            <li>Weather forecasts: Open-Meteo, CC BY 4.0 (from Round 2)</li>
          </ul>
        </div>
        <div className="text-sm">
          <h4 className="font-semibold text-white">About this prototype</h4>
          <p className="mt-3 leading-relaxed text-brand-200">
            Built for Aethermind 2026, BRAC University National Innovation Challenge. Static Round 1
            mockup: the on-phone AI, live weather and syncing are built in the Dec 11–20 sprint.
            MIT License.
          </p>
        </div>
      </div>
    </footer>
  );
}
