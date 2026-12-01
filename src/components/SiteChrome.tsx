import { ArrowRight, Camera, Handshake, Hourglass, Info, ScanSearch } from "lucide-react";
import Image from "next/image";
import { LanguageSwitch, useT } from "@/lib/i18n";

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useT();
  return (
    <a href="#top" className="flex items-center gap-3" aria-label={t("Shotej, back to top", "সতেজ, ওপরে ফিরে যান")}>
      <Image
        src={light ? "/brand/shotej-logo-light.png" : "/brand/shotej-logo.png"}
        alt={t("Shotej logo", "সতেজ লোগো")}
        width={1624}
        height={914}
        priority={!light}
        className="h-10 w-auto"
      />
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold tracking-tight ${
            light ? "text-white" : "text-brand-900"
          }`}
        >
          {t("Shotej", "সতেজ")}
        </span>
        <span
          className={`text-[11px] ${light ? "block text-brand-200" : "hidden text-stone-500 sm:block"}`}
        >
          {t("Fresh crops, fair price", "তাজা ফসল, ন্যায্য দাম")}
        </span>
      </span>
    </a>
  );
}

export function SiteHeader() {
  const { t } = useT();
  const nav: [string, string, string][] = [
    ["#problem", "Problem", "সমস্যা"],
    ["#how", "How it works", "কীভাবে কাজ করে"],
    ["#demo", "Demo", "ডেমো"],
    ["#market", "Market", "বাজার"],
    ["#impact", "Impact", "প্রভাব"],
    ["#business", "Business", "ব্যবসা"],
    ["#technology", "Technology", "প্রযুক্তি"],
  ];
  return (
    <>
      {/* Required honesty notice for the Round 1 static submission */}
      <div className="bg-stone-900 text-stone-200">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 text-xs sm:px-6">
          <Info className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <p>
            {t(
              <>
                <span className="font-medium text-white">Round 1 demo (static prototype):</span> the
                real AI and live data are added from Dec 11. All results and prices here are sample
                numbers.
              </>,
              <>
                <span className="font-medium text-white">রাউন্ড ১ ডেমো (স্ট্যাটিক প্রোটোটাইপ):</span>{" "}
                আসল এআই ও লাইভ তথ্য যোগ হবে ১১ ডিসেম্বর থেকে। এখানের সব ফলাফল ও দাম নমুনা সংখ্যা।
              </>
            )}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-stone-200 bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-5 text-sm font-medium text-stone-600 xl:flex">
            {nav.map(([href, en, bn]) => (
              <a key={href} href={href} className="hover:text-brand-800">
                {t(en, bn)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <a
              href="#demo"
              className="hidden whitespace-nowrap rounded-lg bg-brand-700 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-800 sm:inline-block"
            >
              {t("Try the demo", "ডেমো দেখুন")}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export function Hero() {
  const { t } = useT();
  const stats = [
    {
      value: t("20–44%", "২০–৪৪%"),
      label: t(
        "of fruit and vegetables go to waste after harvest in Bangladesh",
        "বাংলাদেশে ফসল তোলার পর ফল ও সবজির এই অংশ নষ্ট হয়"
      ),
    },
    {
      value: t("<2%", "<২%"),
      label: t("of farm trucks keep produce cool", "কৃষিপণ্যের গাড়িতে ঠান্ডা রাখার ব্যবস্থা আছে"),
    },
    {
      value: t("0", "০"),
      label: t(
        "extra machines needed: just a normal phone camera",
        "বাড়তি কোনো যন্ত্র লাগে না: শুধু সাধারণ ফোনের ক্যামেরা"
      ),
    },
  ];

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
              {t("Track 01 · Agriculture", "ট্র্যাক ০১ · কৃষি")}
            </span>
            <span className="rounded-full bg-[#BF8B2E] px-3 py-1 text-white">
              {t("UN SDG 12.3 · Cut food waste", "জাতিসংঘ SDG ১২.৩ · খাদ্য অপচয় কমানো")}
            </span>
          </div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-brand-200">
            {t(
              "For farmers, local markets and buyers in Bangladesh",
              "বাংলাদেশের কৃষক, হাট ও ক্রেতাদের জন্য"
            )}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
            {t(
              "Sell your crops before they spoil, at a fair price.",
              "ফসল নষ্ট হওয়ার আগেই ন্যায্য দামে বিক্রি করুন।"
            )}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
            {t(
              "Take 3 photos of a crate with any phone. Shotej checks the quality, tells you how many hours the crops will stay fresh, and finds the buyer who pays the most. No more selling cheap in a hurry.",
              "যেকোনো ফোনে ঝুড়ির ৩টি ছবি তুলুন। সতেজ ফসলের মান যাচাই করে, ফসল আর কত ঘণ্টা তাজা থাকবে তা জানায়, আর সবচেয়ে বেশি দাম দেওয়া ক্রেতা খুঁজে দেয়। তাড়াহুড়ো করে কম দামে বিক্রি আর নয়।"
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-sm hover:bg-brand-50"
            >
              {t("Try the demo", "ডেমো দেখুন")} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#impact"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 hover:bg-white/10"
            >
              {t("See the impact", "প্রভাব দেখুন")}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-6">
          <dl className="divide-y divide-white/10 rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-4 px-6 py-5">
                <dt className="w-32 shrink-0 whitespace-nowrap font-display text-3xl font-semibold text-white">
                  {s.value}
                </dt>
                <dd className="text-sm leading-snug text-brand-100">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-brand-300">
            {t("Source", "সূত্র")}: Innovision Consulting / Embassy of the Kingdom of the Netherlands,
            Agro-Logistics System Mapping of Bangladesh (Feb 2026).
          </p>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useT();
  const steps = [
    {
      icon: Camera,
      title: t("Take 3 photos", "৩টি ছবি তুলুন"),
      body: t(
        "Photos of the top, the middle and a random handful. Bad fruit can't hide under good fruit.",
        "ওপরের, মাঝের আর এলোমেলো এক মুঠোর ছবি। ভালো ফলের নিচে খারাপ ফল লুকানো যায় না।"
      ),
    },
    {
      icon: ScanSearch,
      title: t("Check the quality", "মান যাচাই"),
      body: t(
        "The phone gives a grade (A, B or C) and a freshness score out of 100.",
        "ফোন একটি গ্রেড (A, B বা C) আর ১০০-এর মধ্যে তাজা থাকার নম্বর দেয়।"
      ),
    },
    {
      icon: Hourglass,
      title: t("See hours left", "কত ঘণ্টা বাকি দেখুন"),
      body: t(
        "Using the weather and how the crate is kept, it shows how many hours the crops will stay fresh.",
        "আবহাওয়া আর ফসল কীভাবে রাখা আছে তা দেখে জানায় ফসল আর কত ঘণ্টা তাজা থাকবে।"
      ),
    },
    {
      icon: Handshake,
      title: t("Find the best buyer", "সেরা ক্রেতা খুঁজুন"),
      body: t(
        "It finds the buyer who pays the most after transport and can collect in time.",
        "পরিবহন খরচ বাদ দিয়ে যে ক্রেতা সবচেয়ে বেশি দেয় এবং সময়মতো নিতে পারে, তাকে খুঁজে দেয়।"
      ),
    },
  ];

  return (
    <section id="how" className="scroll-mt-20 border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
            {t("How it works", "কীভাবে কাজ করে")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-stone-900">
            {t("Four simple steps at the market", "হাটে চারটি সহজ ধাপ")}
          </h2>
          <p className="mt-3 text-stone-600">
            {t(
              "Farmers don't need a smartphone. The market agent does the check, and the farmer gets an SMS in Bangla with the price.",
              "কৃষকের স্মার্টফোন লাগবে না। হাটের এজেন্ট যাচাই করেন, আর কৃষক বাংলায় এসএমএসে দাম জেনে যান।"
            )}
          </p>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={i} className="relative rounded-2xl border border-stone-200 p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-semibold text-stone-200">
                  {t(`0${i + 1}`, `০${"১২৩৪"[i]}`)}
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
  const { t } = useT();
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
            {t(
              "Checks quality, shows how long crops stay fresh, and finds buyers for tomato, banana and guava. Mango comes next, in summer.",
              "টমেটো, কলা ও পেয়ারার মান যাচাই, কত দিন তাজা থাকবে তা জানানো আর ক্রেতা খোঁজা। এরপর গ্রীষ্মে আসবে আম।"
            )}
          </p>
        </div>
        <div className="text-sm">
          <h4 className="font-semibold text-white">{t("Data sources", "তথ্যসূত্র")}</h4>
          <ul className="mt-3 space-y-2 text-brand-200">
            <li>Innovision Consulting / EKN, Agro-Logistics Mapping (2026)</li>
            <li>IFPRI / BAU value-chain loss study (2024)</li>
            <li>
              {t("Weather", "আবহাওয়া")}: Open-Meteo, CC BY 4.0 ({t("from Round 2", "রাউন্ড ২ থেকে")})
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <h4 className="font-semibold text-white">{t("About this prototype", "এই প্রোটোটাইপ সম্পর্কে")}</h4>
          <p className="mt-3 leading-relaxed text-brand-200">
            {t(
              "Made for Aethermind 2026, BRAC University National Innovation Challenge. This Round 1 demo uses sample data; the real AI, live weather and saving start in the Dec 11–20 build. MIT License.",
              "Aethermind 2026 (ব্র্যাক বিশ্ববিদ্যালয় জাতীয় উদ্ভাবন প্রতিযোগিতা)-এর জন্য তৈরি। রাউন্ড ১-এর এই ডেমোতে নমুনা তথ্য ব্যবহার করা হয়েছে; আসল এআই, লাইভ আবহাওয়া আর তথ্য সংরক্ষণ চালু হবে ১১–২০ ডিসেম্বরের কাজে। MIT লাইসেন্স।"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
