import {
  ArrowDown,
  ArrowRight,
  Camera,
  CloudSun,
  Cpu,
  Database,
  MapPin,
  QrCode,
  Route,
  Timer,
} from "lucide-react";
import { CropIcon } from "./CropIcon";
import { SectionHeading, Source } from "./StorySections";

/* ------------------------------------------------------------------ Market */

const FUNNEL = [
  {
    tag: "Problem size",
    value: "$1.3–2.6B",
    unit: "a year",
    label: "Fruit and vegetables lost after harvest in Bangladesh",
    note: "Innovision / EKN, 2026",
    width: "w-full",
  },
  {
    tag: "Serviceable market",
    value: "৳5,062 Cr",
    unit: "of trade a year",
    label: "150 major collection haats × 25 t a day × 300 days × ৳45/kg",
    note: "৳202.5 Cr a year in revenue at a 4% fee",
    width: "w-full sm:w-[88%]",
  },
  {
    tag: "Year-1 pilot",
    value: "৳6.48 Cr",
    unit: "of trade",
    label: "2 hubs × 2 lots a day × 1 tonne, all year",
    note: "৳28.3 lakh revenue, including 2 subscriptions",
    width: "w-full sm:w-[76%]",
  },
];

const SEGMENTS = [
  {
    role: "Who pays",
    who: "Produce buyers",
    detail:
      "Supermarkets, wholesalers, restaurants and hotels, and processors making sauce, juice, jam and bakery goods. They pay because spoiled stock and sourcing already cost them 15–20%.",
  },
  {
    role: "Who uses it",
    who: "Hub agents at Upazila haats",
    detail:
      "People who already collect crates from farmers at rural markets. NajjoDam gives them a grading tool and a flat fee per lot.",
  },
  {
    role: "Who benefits most",
    who: "Smallholder farmers",
    detail:
      "Tomato, banana and guava growers with a few crates and no cold storage. They use nothing new: they get an SMS with the price.",
  },
];

const SEASONS = [
  { crop: "tomato" as const, name: "Tomato", months: "Winter peak (Nov–Mar)" },
  { crop: "banana" as const, name: "Banana", months: "All year" },
  { crop: "guava" as const, name: "Guava", months: "Jul–Sep and Feb–Mar" },
  { crop: "mango" as const, name: "Mango (Phase 2)", months: "Summer (May–Aug)" },
];

export function MarketSection() {
  return (
    <section id="market" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Market and customers" title="A large, underserved market we can reach through existing haats">
          <p>
            We don&apos;t need to build warehouses or sign up farmers one by one. The hubs, the
            agents and the buyers already exist; NajjoDam makes the trade between them faster and
            fairer. Figures below use a blended wholesale price of ৳45/kg.
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {FUNNEL.map((f, i) => (
              <div
                key={f.tag}
                className={`${f.width} rounded-2xl p-5 ${
                  i === 0
                    ? "bg-brand-900 text-white"
                    : i === 1
                      ? "bg-brand-700 text-white"
                      : "border border-brand-200 bg-brand-50 text-brand-950"
                }`}
              >
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wide ${
                    i === 2 ? "text-brand-700" : "text-brand-200"
                  }`}
                >
                  {f.tag}
                </p>
                <p className="mt-1 font-display text-3xl font-semibold">
                  {f.value}{" "}
                  <span className={`text-base font-normal ${i === 2 ? "text-brand-700" : "text-brand-200"}`}>
                    {f.unit}
                  </span>
                </p>
                <p className={`mt-1 text-sm ${i === 2 ? "text-brand-900" : "text-brand-50"}`}>{f.label}</p>
                <p className={`mt-1 text-xs ${i === 2 ? "text-brand-700" : "text-brand-200"}`}>{f.note}</p>
              </div>
            ))}
            <Source>
              The problem size is the value lost each year, not revenue we can capture. The
              serviceable market and pilot figures are our projections.
            </Source>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-semibold text-stone-900">Target customers</h3>
            <ul className="mt-4 space-y-4">
              {SEGMENTS.map((s) => (
                <li key={s.role} className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">
                    {s.role}
                  </p>
                  <p className="mt-0.5 font-semibold text-stone-900">{s.who}</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-semibold text-stone-900">
              <MapPin className="h-4 w-4 text-brand-600" /> Where we start
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Two pilot hubs, then the major collection haats that supply Dhaka: Bogura, Rajshahi,
              Jessore, Tangail, Cumilla and Munshiganj. Each new hub needs only an agent with a
              phone, so expansion is fast and cheap.
            </p>
            <ol className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              {[
                ["Year 1", "2 hubs"],
                ["Year 3", "20 hubs"],
                ["Full reach", "150 haats"],
              ].map(([when, what]) => (
                <li key={when} className="rounded-lg bg-stone-50 px-2 py-3">
                  <div className="font-semibold text-stone-900">{what}</div>
                  <div className="text-stone-500">{when}</div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="font-semibold text-stone-900">Revenue all year, not one season</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              The three launch crops peak at different times, and mango covers the summer gap, so
              hubs have produce to grade in every month.
            </p>
            <ul className="mt-4 divide-y divide-stone-100">
              {SEASONS.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="flex items-center gap-2 font-medium text-stone-800">
                    <CropIcon crop={s.crop} className="h-5 w-5" /> {s.name}
                  </span>
                  <span className="text-stone-500">{s.months}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Technology */

const PIPELINE = [
  {
    icon: Camera,
    title: "3 live photos",
    body: "Top, middle and a random handful. Gallery uploads are blocked.",
  },
  {
    icon: Cpu,
    title: "AI on the phone",
    body: "A 6 MB MobileNetV3 model grades crop and quality (9 classes) in about 30–50 ms per photo, and rejects anything that isn't produce.",
  },
  {
    icon: Timer,
    title: "Shelf-life engine",
    body: "Steps through the next hours of forecast temperature and humidity to estimate when the produce will spoil.",
  },
  {
    icon: Route,
    title: "Buyer router",
    body: "Drops buyers who can't receive it in time, then ranks the rest by price minus transport.",
  },
  {
    icon: QrCode,
    title: "QR certificate",
    body: "Saved on the phone when offline and synced later. The buyer scans it on delivery.",
  },
];

const STACK = [
  { icon: Cpu, name: "onnxruntime-web", role: "Runs the model in the browser" },
  { icon: CloudSun, name: "Open-Meteo", role: "Free 5-day hourly weather" },
  { icon: Database, name: "Supabase", role: "Batches, bids and certificates" },
  { icon: Route, name: "Next.js PWA", role: "Installable, works offline" },
];

const DATASETS = [
  { name: "SAU Dhaka Tomato dataset", detail: "2,986 Bangladeshi tomato photos (Data in Brief, 2023)" },
  { name: "FruitNet", detail: "2,485 banana and 2,429 guava phone photos, good / mixed / bad" },
  { name: "Banana & Guava dataset", detail: "1,738 sunlight photos graded A / B / defect (2024)" },
  { name: "Our own Dhaka test set", detail: "30–50 bazar photos per crop, kept out of training to test honestly" },
];

export function TechnologySection() {
  return (
    <section id="technology" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Technology" title="Real AI on a basic phone, at almost no cost">
          <p>
            This is not a chatbot wrapper. A small vision model runs on the agent&apos;s phone,
            and a physics-based formula turns its result into hours of shelf life. Round 1 is a
            static mockup; the parts below are built in the Dec 11–20 sprint.
          </p>
        </SectionHeading>

        <ol className="mt-10 grid gap-3 lg:grid-cols-5">
          {PIPELINE.map((p, i) => (
            <li key={p.title} className="relative">
              <div className="rounded-2xl border border-stone-200 bg-canvas p-5 lg:h-full">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-700 text-white">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-stone-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{p.body}</p>
              </div>
              {i < PIPELINE.length - 1 && (
                <>
                  <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-brand-600 lg:block" />
                  <ArrowDown className="mx-auto my-1 h-4 w-4 text-brand-600 lg:hidden" />
                </>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-brand-900 md:grid-cols-2">
          <p>
            <span className="font-semibold">Season-aware:</span> the app knows today&apos;s
            Bangladeshi season (Rabi, Kharif-1, Kharif-2) and gives in-season crops more weight, so
            look-alike crops that never share a market aren&apos;t confused. Stored produce can
            still be checked out of season.
          </p>
          <p>
            <span className="font-semibold">Built to add crops:</span> from Phase 2 the model
            first detects the crop, then a small per-crop head grades it. Adding mango means new
            photos and one new head, not a full rebuild.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl bg-brand-900 p-6 text-white lg:col-span-7">
            <h3 className="font-display text-xl font-semibold">How the shelf-life estimate works</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              Each crop has a known shelf life at 20°C. The AI&apos;s freshness score tells us how
              much of that life is left. Produce spoils faster in heat (each 10°C roughly doubles
              the rate, using crop-specific values from UC Davis research), so we count the hours
              down against the real forecast. We never subtract harvest time separately, because
              the photos already show the ageing.
            </p>
            <div className="mt-5 rounded-xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                Worked example: tomato in an open truck
              </p>
              <ol className="mt-3 space-y-2 text-sm text-brand-50">
                <li>
                  <span className="text-brand-300">1.</span> Freshness 56/100 × 144 h base life ={" "}
                  <strong className="text-white">81 hours left at 20°C</strong>
                </li>
                <li>
                  <span className="text-brand-300">2.</span> 24°C day + 4°C in the truck = 28°C, so
                  it spoils <strong className="text-white">1.95× faster</strong>
                </li>
                <li>
                  <span className="text-brand-300">3.</span> 81 ÷ 1.95 ≈{" "}
                  <strong className="text-white">41 hours</strong>; the 3 photos agree, so ±15% gives{" "}
                  <strong className="text-white">35–48 hours</strong>
                </li>
                <li>
                  <span className="text-brand-300">4.</span> Too short for a supermarket, so it goes
                  to the best-paying local or processing buyer today
                </li>
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-stone-200 p-6">
              <h3 className="font-semibold text-stone-900">Training data</h3>
              <ul className="mt-3 space-y-3">
                {DATASETS.map((d) => (
                  <li key={d.name} className="text-sm">
                    <p className="font-medium text-stone-800">{d.name}</p>
                    <p className="text-stone-500">{d.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-stone-200 p-6">
              <h3 className="font-semibold text-stone-900">Built on free, proven tools</h3>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {STACK.map((s) => (
                  <li key={s.name} className="flex gap-2.5 text-sm">
                    <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>
                      <span className="block font-medium text-stone-800">{s.name}</span>
                      <span className="text-xs text-stone-500">{s.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                ৳0 to run the prototype on free tiers. About $75 a month in production, already
                counted in our operating costs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
