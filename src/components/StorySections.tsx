import {
  Building2,
  Check,
  Factory,
  Landmark,
  Minus,
  Smartphone,
  Snowflake,
  Store,
  TrendingDown,
  Truck,
  Users,
  WifiOff,
} from "lucide-react";
import type { ReactNode } from "react";
import { CropIcon } from "./CropIcon";

/* Shared section heading */
export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-sm font-semibold uppercase tracking-[0.14em] ${
          light ? "text-brand-300" : "text-brand-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-stone-900"
        }`}
      >
        {title}
      </h2>
      {children && (
        <div className={`mt-3 leading-relaxed ${light ? "text-brand-100" : "text-stone-600"}`}>
          {children}
        </div>
      )}
    </div>
  );
}

export function Source({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-[11px] leading-snug text-stone-400">{children}</p>;
}

/* ------------------------------------------------------------------ Problem */

const ROOT_CAUSES = [
  {
    icon: Snowflake,
    value: "90%+",
    label: "of cold storage holds potatoes",
    body: "Almost no cold storage is left for fruit and vegetables.",
  },
  {
    icon: Truck,
    value: "<2%",
    label: "of farm transport is refrigerated",
    body: "Produce travels in open trucks in the heat.",
  },
  {
    icon: TrendingDown,
    value: "$1.3–2.6B",
    label: "lost every year",
    body: "20–44% of fruit and vegetables are lost after harvest.",
  },
  {
    icon: Store,
    value: "200–300%",
    label: "farm-to-shop price gap",
    body: "Consumers pay far more than farmers receive.",
  },
];

const CROP_LOSSES = [
  {
    crop: "tomato" as const,
    name: "Tomato",
    bn: "টমেটো",
    loss: "28%",
    detail: "lost across the value chain",
    source: "IFPRI / BAU, 2024",
  },
  {
    crop: "banana" as const,
    name: "Banana",
    bn: "কলা",
    loss: "20%",
    detail: "lost nationally; highest supershop loss in Dhaka (5%)",
    source: "IFPRI / BAU, 2024",
  },
  {
    crop: "guava" as const,
    name: "Guava",
    bn: "পেয়ারা",
    loss: "30–50%",
    detail: "lost during handling and ripening",
    source: "Sultana et al., PSTU, 2021",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="The problem" title="Farmers don't lose money because of low prices. They lose it to time.">
          <p>
            Once tomatoes, bananas or guavas are harvested, they start to spoil. A farmer without
            cold storage can&apos;t wait two days for a better offer, and the middleman knows it.
            So the farmer sells at a deep discount, or the produce rots. Bangladesh grows enough
            food; what it lacks is a way to sell perishable produce <em>in time</em>.
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROOT_CAUSES.map((c) => (
            <div key={c.label} className="rounded-2xl border border-stone-200 bg-white p-6">
              <c.icon className="h-5 w-5 text-brand-600" />
              <p className="mt-4 font-display text-3xl font-semibold text-stone-900">{c.value}</p>
              <p className="text-sm font-semibold text-stone-800">{c.label}</p>
              <p className="mt-2 text-sm text-stone-600">{c.body}</p>
            </div>
          ))}
        </div>
        <Source>
          Source: Innovision Consulting / Embassy of the Kingdom of the Netherlands, Agro-Logistics
          System Mapping of Bangladesh (Feb 2026), Executive Summary.
        </Source>

        <div className="mt-12 rounded-2xl border border-stone-200 bg-white">
          <div className="border-b border-stone-200 px-6 py-4">
            <h3 className="font-semibold text-stone-900">Why we start with these three crops</h3>
            <p className="text-sm text-stone-500">
              High losses, grown by smallholders, sold in every Dhaka bazar, and their decay is
              visible on the skin, so a phone camera can see it.
            </p>
          </div>
          <div className="grid divide-y divide-stone-100 md:grid-cols-3 md:divide-x md:divide-y-0">
            {CROP_LOSSES.map((c) => (
              <div key={c.name} className="flex gap-4 p-6">
                <CropIcon crop={c.crop} className="h-10 w-10 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    {c.name} <span className="font-normal text-stone-500">{c.bn}</span>
                  </p>
                  <p className="font-display text-3xl font-semibold text-red-700">{c.loss}</p>
                  <p className="text-sm text-stone-600">{c.detail}</p>
                  <Source>{c.source}</Source>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Who it helps */

const AUDIENCES = [
  {
    icon: Users,
    who: "Farmers",
    bn: "কৃষক",
    points: [
      "Free to use; no smartphone or app needed",
      "Bangla SMS with the exact buyer price for every crate",
      "No more forced selling: older produce still reaches a paying buyer",
      "A record of verified sales to show a bank later",
    ],
  },
  {
    icon: Building2,
    who: "Hub agents",
    bn: "সংগ্রহ কেন্দ্র",
    points: [
      "One phone does the grading: no sensors or extra hardware",
      "Works in markets with weak or no internet",
      "Flat ৳200 per lot, paid from the buyer fee",
      "Small farmers' crates pooled into full, economical truckloads",
    ],
  },
  {
    icon: Store,
    who: "Supermarkets and restaurants",
    bn: "ক্রেতা",
    points: [
      "Quality graded before it ships, from three layers of the crate",
      "QR certificate on every batch ends quality disputes",
      "Buy only stock that will last until it's sold",
      "Pay on delivery through escrow",
    ],
  },
  {
    icon: Factory,
    who: "Processors",
    bn: "প্রক্রিয়াজাতকারী",
    points: [
      "Steady supply of ripe produce for sauce, juice, jam and bakery",
      "Early alert when a batch has under 2 days left",
      "Fair price for fruit that would otherwise be dumped",
      "Shorter trips from nearby hubs",
    ],
  },
];

export function WhoItHelps() {
  return (
    <section id="who" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Who it helps" title="Better for everyone in the chain, starting with the farmer">
          <p>
            The hub agent isn&apos;t another middleman. They are a transparent grader paid a flat
            fee, and the farmer sees the buyer&apos;s price on every scan, so nobody can hide the
            margin.
          </p>
        </SectionHeading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <div
              key={a.who}
              className={`rounded-2xl p-6 ${
                i === 0 ? "bg-brand-800 text-white" : "border border-stone-200 bg-canvas"
              }`}
            >
              <a.icon className={`h-6 w-6 ${i === 0 ? "text-brand-200" : "text-brand-600"}`} />
              <h3 className="mt-4 text-lg font-semibold">{a.who}</h3>
              <p className={`text-xs ${i === 0 ? "text-brand-200" : "text-stone-500"}`}>{a.bn}</p>
              <ul className="mt-4 space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm leading-snug">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        i === 0 ? "text-brand-300" : "text-brand-600"
                      }`}
                    />
                    <span className={i === 0 ? "text-brand-50" : "text-stone-700"}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- Impact on Bangladesh */

const SDGS = [
  {
    number: "12.3",
    name: "Responsible consumption: halve food loss",
    role: "Primary goal",
    what: "Produce with under 2 days left goes to processors instead of rotting.",
    measure: "Kilograms saved, compared with the hub's own spoilage rate before Shotej.",
    color: "bg-[#BF8B2E]",
  },
  {
    number: "2.3",
    name: "Zero hunger: double small farmers' income",
    role: "Secondary goal",
    what: "Farmers sell at a fair price instead of a forced, distress price.",
    measure:
      "Extra taka per kg: what the farmer receives after transport and fees, minus what a local distress sale would have paid.",
    color: "bg-[#DDA63A]",
  },
  {
    number: "8.10",
    name: "Decent work: access to finance",
    role: "Phase 2",
    what: "Every confirmed delivery builds a verified sales history.",
    measure:
      "Farmers with a sales record they can show a bank, without needing land as collateral.",
    color: "bg-[#A21942]",
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="scroll-mt-16 bg-brand-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Impact on Bangladesh" title="Measured against real targets, not slogans" light>
          <p>
            Each UN Sustainable Development Goal target is tracked with a number from real
            deliveries, compared with what would have happened without Shotej.
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SDGS.map((s) => (
            <div key={s.number} className="flex flex-col rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
              <div className="flex items-center gap-4 border-b border-white/10 p-6">
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg font-display text-lg font-semibold text-white ${s.color}`}
                >
                  {s.number}
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                    UN SDG target · {s.role}
                  </p>
                  <p className="font-semibold leading-snug">{s.name}</p>
                </div>
              </div>
              <div className="space-y-4 p-6 text-sm">
                <div>
                  <p className="font-semibold text-brand-200">How Shotej helps</p>
                  <p className="mt-1 text-brand-50">{s.what}</p>
                </div>
                <div>
                  <p className="font-semibold text-brand-200">How we measure it</p>
                  <p className="mt-1 text-brand-50">{s.measure}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold">What it means for the economy</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-100">
              Money that is lost to rotting produce today stays in rural Bangladesh: with farmers,
              local hubs and nearby processors. The figures are our projections, based on a blended
              wholesale price of ৳45/kg.
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {[
              {
                tag: "Year-1 pilot",
                value: "1,440 t",
                label: "of produce graded and routed",
                note: "2 hubs × 2 lots a day × 1 tonne. ৳6.48 crore of trade.",
              },
              {
                tag: "Rural jobs",
                value: "৳2.9 lakh",
                label: "a year paid to local hub agents in the pilot",
                note: "1,440 lots × ৳200 flat fee, earned in the village, not in Dhaka. Grows to ৳72 lakh a year at 20 hubs.",
              },
              {
                tag: "The national gap",
                value: "$1.3–2.6B",
                label: "lost to post-harvest waste each year",
                note: "The problem Shotej addresses (Innovision / EKN, 2026).",
              },
            ].map((m) => (
              <div key={m.tag} className="rounded-2xl bg-white p-5 text-stone-900">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">
                  {m.tag}
                </dt>
                <dd className="mt-2 font-display text-3xl font-semibold">{m.value}</dd>
                <dd className="text-sm font-medium text-stone-700">{m.label}</dd>
                <dd className="mt-2 text-xs text-stone-500">{m.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Why it's different */

type Cell = boolean | string;
const COMPARE: { feature: string; us: Cell; price: Cell; disease: Cell; trading: Cell }[] = [
  { feature: "Predicts how long produce will stay fresh", us: true, price: false, disease: false, trading: false },
  { feature: "Sends older produce to processors instead of the bin", us: true, price: false, disease: false, trading: "Partly" },
  { feature: "Picks the buyer by profit after transport", us: true, price: false, disease: false, trading: "Partly" },
  { feature: "No sensors, cold rooms or warehouses needed", us: true, price: true, disease: true, trading: false },
  { feature: "Works with weak or no internet", us: true, price: false, disease: "Some", trading: false },
  { feature: "Farmer needs no smartphone", us: true, price: false, disease: false, trading: "Varies" },
  { feature: "Grades quality from photos", us: true, price: false, disease: "Disease only", trading: "By hand" },
  { feature: "Shows daily market prices", us: "Phase 2", price: true, disease: false, trading: "Some" },
];

function CellMark({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-stone-100 text-stone-400">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  return <span className="text-xs font-medium text-stone-500">{value}</span>;
}

const STRENGTHS = [
  { icon: Smartphone, title: "AI runs on the phone", body: "The grading model runs inside the browser, so there is no server cost per scan." },
  { icon: WifiOff, title: "Works offline", body: "Scans are saved on the phone and sync when the signal returns." },
  { icon: Landmark, title: "Costs ৳0 to run the prototype", body: "Free hosting, free weather data and free training GPUs. No hardware to buy." },
];

export function WhyDifferent() {
  return (
    <section id="why" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Why Shotej" title="Not another price tracker or disease app">
          <p>
            Most agritech tools tell farmers the price or diagnose a sick plant. Neither solves the
            real problem: produce that will spoil before it&apos;s sold. Shotej is a light layer
            that plugs into hubs and buyers that already exist, so it complements services like
            iFarmer, Fashol and Agroshift rather than competing with them.
          </p>
        </SectionHeading>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-left text-xs text-stone-500">
                <th className="px-5 py-4 font-medium">What it does</th>
                <th className="bg-brand-50 px-4 py-4 text-center font-semibold text-brand-800">Shotej</th>
                <th className="px-4 py-4 text-center font-medium">Price-tracker apps</th>
                <th className="px-4 py-4 text-center font-medium">Crop-disease apps</th>
                <th className="px-4 py-4 text-center font-medium">Warehouse trading platforms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {COMPARE.map((row) => (
                <tr key={row.feature}>
                  <td className="px-5 py-3.5 text-stone-800">{row.feature}</td>
                  <td className="bg-brand-50/60 px-4 py-3.5 text-center"><CellMark value={row.us} /></td>
                  <td className="px-4 py-3.5 text-center"><CellMark value={row.price} /></td>
                  <td className="px-4 py-3.5 text-center"><CellMark value={row.disease} /></td>
                  <td className="px-4 py-3.5 text-center"><CellMark value={row.trading} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-stone-400">
          General comparison by type of tool, based on our own market research.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STRENGTHS.map((s) => (
            <div key={s.title} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700">
                <s.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-stone-900">{s.title}</h3>
                <p className="mt-1 text-sm text-stone-600">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Business model */

export function BusinessModel() {
  const rows = [
    ["Lots a month", "120", "3,000"],
    ["Produce traded a month", "৳54 lakh", "৳13.5 crore"],
    ["4% buyer commission", "৳2.16 lakh", "৳54 lakh"],
    ["Salvage alert subscriptions", "৳0.20 lakh", "৳2 lakh"],
    ["Operating costs", "৳1.15 lakh", "৳22 lakh"],
  ];
  return (
    <section id="business" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Business model" title="Free for farmers. Buyers pay a small fee.">
            <p>
              Buyers pay a 4% commission on each delivery. That is much less than the 15–20% they
              lose today to spoiled stock and sourcing costs. They can also subscribe for ৳10,000 a
              month to get first alerts on produce with under 2 days left.
            </p>
            <p className="mt-3">
              Payment goes through escrow and is released 1–2 days after the buyer scans the QR
              certificate, so Shotej never has to pre-pay farmers out of its own pocket.
            </p>
          </SectionHeading>
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-stone-200">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-left text-xs text-stone-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Per month</th>
                  <th className="px-5 py-3 text-right font-medium">Year-1 pilot<br /><span className="font-normal">2 hubs</span></th>
                  <th className="px-5 py-3 text-right font-medium">Year-3 plan<br /><span className="font-normal">20 hubs</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map(([label, y1, y3]) => (
                  <tr key={label}>
                    <td className="px-5 py-3 text-stone-700">{label}</td>
                    <td className="px-5 py-3 text-right text-stone-900">{y1}</td>
                    <td className="px-5 py-3 text-right text-stone-900">{y3}</td>
                  </tr>
                ))}
                <tr className="bg-brand-50">
                  <td className="px-5 py-3.5 font-semibold text-brand-900">Net contribution</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-brand-900">
                    ৳1.21 lakh <span className="block text-xs font-normal text-brand-700">~51% margin</span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-brand-900">
                    ৳34 lakh <span className="block text-xs font-normal text-brand-700">~61% margin</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-stone-400">
            Projections. Lots of 1,000 kg at a blended ৳45/kg. Costs include agent fees, field
            support, SMS and payment fees, and cloud hosting.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Roadmap */

const ROADMAP = [
  {
    when: "Dec 5, 2026",
    title: "Round 1 prototype",
    body: "This interactive site, with simulated results, so judges can try the full flow.",
    status: "Now",
  },
  {
    when: "Dec 11–20",
    title: "Working product",
    body: "AI grading on the phone, live weather forecasts, offline saving, a real buyer database and shareable QR certificates.",
    status: "Next",
  },
  {
    when: "2027 pilot",
    title: "Two collection hubs",
    body: "Field pilot to measure food saved and farmer income against each hub's starting point.",
    status: "Planned",
  },
  {
    when: "Phase 2",
    title: "Mango, credit and market prices",
    body: "Mango for the summer season, verified sales histories that banks can use for lending, and daily government market prices (DAM) as a fair-price check for every offer.",
    status: "Planned",
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Roadmap" title="From prototype to pilot" />
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {ROADMAP.map((r, i) => (
            <li key={r.title} className="relative rounded-2xl border border-stone-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">{r.when}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    i === 0 ? "bg-brand-700 text-white" : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-stone-900">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
