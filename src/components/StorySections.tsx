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
import { useT } from "@/lib/i18n";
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

export function ProblemSection() {
  const { t } = useT();
  const rootCauses = [
    {
      icon: Snowflake,
      value: t("90%+", "৯০%+"),
      label: t("of cold storage holds potatoes", "ঠান্ডা ঘরে শুধু আলু রাখা হয়"),
      body: t(
        "Almost no cold storage is left for fruit and vegetables.",
        "ফল আর সবজির জন্য প্রায় কোনো ঠান্ডা ঘর থাকে না।"
      ),
    },
    {
      icon: Truck,
      value: t("<2%", "<২%"),
      label: t("of farm trucks keep produce cool", "কৃষিপণ্যের গাড়িতে ঠান্ডা রাখার ব্যবস্থা আছে"),
      body: t("Crops travel in open trucks in the heat.", "ফসল যায় খোলা ট্রাকে, রোদের মধ্যে।"),
    },
    {
      icon: TrendingDown,
      value: t("$1.3–2.6B", "১৩০–২৬০ কোটি ডলার"),
      label: t("lost every year", "প্রতি বছর নষ্ট হয়"),
      body: t(
        "20–44% of fruit and vegetables go to waste after harvest.",
        "ফসল তোলার পর ২০–৪৪% ফল ও সবজি নষ্ট হয়।"
      ),
    },
    {
      icon: Store,
      value: t("200–300%", "২০০–৩০০%"),
      label: t("price gap from farm to shop", "খেত থেকে দোকান পর্যন্ত দামের ফারাক"),
      body: t(
        "Shoppers pay far more than farmers get.",
        "ক্রেতা যা দেন, কৃষক তার অনেক কম পান।"
      ),
    },
  ];

  const cropLosses = [
    {
      crop: "tomato" as const,
      name: t("Tomato", "টমেটো"),
      other: t("টমেটো", "Tomato"),
      loss: t("28%", "২৮%"),
      detail: t("lost along the way from farm to shop", "খেত থেকে দোকানে যাওয়ার পথে নষ্ট হয়"),
      source: "IFPRI / BAU, 2024",
    },
    {
      crop: "banana" as const,
      name: t("Banana", "কলা"),
      other: t("কলা", "Banana"),
      loss: t("20%", "২০%"),
      detail: t(
        "lost across the country; the biggest supershop loss in Dhaka (5%)",
        "সারা দেশে নষ্ট হয়; ঢাকার সুপারশপে সবচেয়ে বেশি ক্ষতি (৫%)"
      ),
      source: "IFPRI / BAU, 2024",
    },
    {
      crop: "guava" as const,
      name: t("Guava", "পেয়ারা"),
      other: t("পেয়ারা", "Guava"),
      loss: t("30–50%", "৩০–৫০%"),
      detail: t("lost while handling and ripening", "নাড়াচাড়া ও পাকার সময় নষ্ট হয়"),
      source: "Sultana et al., PSTU, 2021",
    },
  ];

  return (
    <section id="problem" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("The problem", "সমস্যা")}
          title={t(
            "Farmers don't lose money because of low prices. They lose it to time.",
            "কম দামের জন্য নয়, সময়ের অভাবে কৃষক টাকা হারান।"
          )}
        >
          <p>
            {t(
              "Once tomatoes, bananas or guavas are picked, they start to go bad. Without cold storage, a farmer can't wait two days for a better price, and the middleman knows it. So the farmer sells very cheap, or the crops rot. Bangladesh grows enough food; what it lacks is a way to sell it in time.",
              "টমেটো, কলা বা পেয়ারা তোলার পরই নষ্ট হতে শুরু করে। ঠান্ডা ঘর না থাকায় কৃষক ভালো দামের জন্য দুই দিন অপেক্ষা করতে পারেন না, আর মধ্যস্বত্বভোগী তা জানেন। তাই কৃষক খুব কম দামে বিক্রি করেন, নয়তো ফসল পচে যায়। বাংলাদেশে ফসলের অভাব নেই; অভাব হলো সময়মতো বিক্রির উপায়।"
            )}
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rootCauses.map((c) => (
            <div key={c.label} className="rounded-2xl border border-stone-200 bg-white p-6">
              <c.icon className="h-5 w-5 text-brand-600" />
              <p className="mt-4 font-display text-3xl font-semibold text-stone-900">{c.value}</p>
              <p className="text-sm font-semibold text-stone-800">{c.label}</p>
              <p className="mt-2 text-sm text-stone-600">{c.body}</p>
            </div>
          ))}
        </div>
        <Source>
          {t("Source", "সূত্র")}: Innovision Consulting / Embassy of the Kingdom of the Netherlands,
          Agro-Logistics System Mapping of Bangladesh (Feb 2026), Executive Summary.
        </Source>

        <div className="mt-12 rounded-2xl border border-stone-200 bg-white">
          <div className="border-b border-stone-200 px-6 py-4">
            <h3 className="font-semibold text-stone-900">
              {t("Why we start with these three crops", "কেন এই তিনটি ফসল দিয়ে শুরু")}
            </h3>
            <p className="text-sm text-stone-500">
              {t(
                "They waste a lot, small farmers grow them, every Dhaka bazar sells them, and you can see them going bad on the skin, so a phone camera can too.",
                "এগুলো অনেক নষ্ট হয়, ছোট কৃষকেরা চাষ করেন, ঢাকার প্রতিটি বাজারে বিক্রি হয়, আর নষ্ট হওয়া খোসায় দেখা যায়, তাই ফোনের ক্যামেরাও তা ধরতে পারে।"
              )}
            </p>
          </div>
          <div className="grid divide-y divide-stone-100 md:grid-cols-3 md:divide-x md:divide-y-0">
            {cropLosses.map((c) => (
              <div key={c.crop} className="flex gap-4 p-6">
                <CropIcon crop={c.crop} className="h-10 w-10 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    {c.name} <span className="font-normal text-stone-500">{c.other}</span>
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

export function WhoItHelps() {
  const { t } = useT();
  const audiences = [
    {
      icon: Users,
      who: t("Farmers", "কৃষক"),
      other: t("কৃষক", "Farmers"),
      points: [
        t("Free to use; no smartphone or app needed", "বিনামূল্যে; স্মার্টফোন বা অ্যাপ লাগে না"),
        t("A Bangla SMS with the exact price for every crate", "প্রতিটি ঝুড়ির সঠিক দাম বাংলায় এসএমএসে"),
        t(
          "No more selling cheap in a hurry: older crops still find a paying buyer",
          "তাড়াহুড়োয় কম দামে বিক্রি আর নয়: একটু পুরোনো ফসলেরও ক্রেতা মেলে"
        ),
        t("A record of sales to show a bank later", "পরে ব্যাংকে দেখানোর মতো বিক্রির রেকর্ড"),
      ],
    },
    {
      icon: Building2,
      who: t("Market agents", "হাটের এজেন্ট"),
      other: t("হাটের এজেন্ট", "Market agents"),
      points: [
        t("One phone does the checking: no extra machines", "একটি ফোনেই যাচাই: বাড়তি যন্ত্র লাগে না"),
        t("Works where the internet is weak or missing", "দুর্বল বা ইন্টারনেট না থাকলেও চলে"),
        t("A fixed ৳200 per lot, paid from the buyer's fee", "প্রতি লটে নির্দিষ্ট ৳২০০, ক্রেতার ফি থেকে"),
        t(
          "Small farmers' crates shared in full, cheaper trucks",
          "ছোট কৃষকদের ঝুড়ি একসাথে ভরা ট্রাকে, খরচ কম"
        ),
      ],
    },
    {
      icon: Store,
      who: t("Supermarkets and restaurants", "সুপারমার্কেট ও রেস্তোরাঁ"),
      other: t("ক্রেতা", "Buyers"),
      points: [
        t("Quality checked before it leaves, from 3 layers of the crate", "পাঠানোর আগেই ঝুড়ির ৩ স্তর থেকে মান যাচাই"),
        t("A QR certificate on every batch ends arguments about quality", "প্রতি ব্যাচে QR সনদ, মান নিয়ে আর ঝগড়া নয়"),
        t("Only buy stock that will last until it's sold", "শুধু সেই মাল কিনুন যা বিক্রি পর্যন্ত টিকবে"),
        t("Pay safely after delivery", "পণ্য পাওয়ার পর নিরাপদে টাকা দিন"),
      ],
    },
    {
      icon: Factory,
      who: t("Factories", "কারখানা"),
      other: t("প্রক্রিয়াজাতকারী", "Processors"),
      points: [
        t("Steady supply of ripe crops for sauce, juice, jam and cake", "সস, জুস, জ্যাম ও কেকের জন্য নিয়মিত পাকা ফসল"),
        t("Early alert when a batch has less than 2 days left", "২ দিনের কম সময় বাকি থাকলে আগাম খবর"),
        t("Fair price for fruit that would otherwise be thrown away", "যে ফল ফেলে দেওয়া হতো, তার ন্যায্য দাম"),
        t("Shorter trips from nearby markets", "কাছের হাট থেকে কম দূরত্ব"),
      ],
    },
  ];

  return (
    <section id="who" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Who it helps", "কাদের উপকার")}
          title={t(
            "Better for everyone, starting with the farmer",
            "সবার জন্য ভালো, শুরুটা কৃষক দিয়ে"
          )}
        >
          <p>
            {t(
              "The market agent is not another middleman. They check quality for a fixed fee, and the farmer sees the buyer's price every time, so nobody can hide a cut.",
              "হাটের এজেন্ট নতুন কোনো মধ্যস্বত্বভোগী নন। তিনি নির্দিষ্ট ফি নিয়ে মান যাচাই করেন, আর কৃষক প্রতিবার ক্রেতার দাম দেখতে পান, তাই কেউ গোপনে ভাগ নিতে পারে না।"
            )}
          </p>
        </SectionHeading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 ${
                i === 0 ? "bg-brand-800 text-white" : "border border-stone-200 bg-canvas"
              }`}
            >
              <a.icon className={`h-6 w-6 ${i === 0 ? "text-brand-200" : "text-brand-600"}`} />
              <h3 className="mt-4 text-lg font-semibold">{a.who}</h3>
              <p className={`text-xs ${i === 0 ? "text-brand-200" : "text-stone-500"}`}>{a.other}</p>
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

export function ImpactSection() {
  const { t } = useT();
  const sdgs = [
    {
      number: t("12.3", "১২.৩"),
      name: t("Cut food waste by half", "খাদ্য অপচয় অর্ধেকে নামানো"),
      role: t("Main goal", "প্রধান লক্ষ্য"),
      what: t(
        "Crops with less than 2 days left go to factories instead of rotting.",
        "২ দিনের কম সময় বাকি থাকা ফসল পচে না গিয়ে কারখানায় যায়।"
      ),
      measure: t(
        "Kilograms saved, compared with how much each market wasted before Shotej.",
        "সতেজের আগে প্রতিটি হাটে কত নষ্ট হতো, তার তুলনায় কত কেজি বাঁচল।"
      ),
      color: "bg-[#BF8B2E]",
    },
    {
      number: t("2.3", "২.৩"),
      name: t("Raise small farmers' income", "ছোট কৃষকের আয় বাড়ানো"),
      role: t("Second goal", "দ্বিতীয় লক্ষ্য"),
      what: t(
        "Farmers sell at a fair price instead of a hurried, cheap one.",
        "কৃষক তাড়াহুড়োর কম দামে নয়, ন্যায্য দামে বিক্রি করেন।"
      ),
      measure: t(
        "Extra taka per kg: what the farmer gets after transport and fees, minus what a hurried local sale would pay.",
        "কেজিপ্রতি বাড়তি টাকা: পরিবহন ও ফি বাদে কৃষক যা পান, তা থেকে তাড়াহুড়োর স্থানীয় বিক্রির দাম বাদ দিয়ে।"
      ),
      color: "bg-[#DDA63A]",
    },
    {
      number: t("8.10", "৮.১০"),
      name: t("Easier access to loans", "সহজে ঋণ পাওয়া"),
      role: t("Phase 2", "দ্বিতীয় ধাপ"),
      what: t(
        "Every confirmed delivery adds to a trusted sales record.",
        "প্রতিটি নিশ্চিত ডেলিভারি একটি বিশ্বস্ত বিক্রির রেকর্ডে যোগ হয়।"
      ),
      measure: t(
        "Farmers with a sales record a bank accepts, without land as security.",
        "কতজন কৃষকের এমন রেকর্ড আছে যা ব্যাংক মানে, জমি বন্ধক ছাড়াই।"
      ),
      color: "bg-[#A21942]",
    },
  ];

  const economy = [
    {
      tag: t("First-year test", "প্রথম বছরের পরীক্ষা"),
      value: t("1,440 t", "১,৪৪০ টন"),
      label: t("of crops checked and sold", "ফসল যাচাই ও বিক্রি"),
      note: t(
        "2 markets × 2 lots a day × 1 tonne. ৳6.48 crore of trade.",
        "২টি হাট × দিনে ২ লট × ১ টন। ৳৬.৪৮ কোটি টাকার কেনাবেচা।"
      ),
    },
    {
      tag: t("Village jobs", "গ্রামের কাজ"),
      value: t("৳2.9 lakh", "৳২.৯ লাখ"),
      label: t("a year paid to local market agents", "বছরে স্থানীয় হাটের এজেন্টদের আয়"),
      note: t(
        "1,440 lots × ৳200 fee, earned in the village, not in Dhaka. Grows to ৳72 lakh a year at 20 markets.",
        "১,৪৪০ লট × ৳২০০ ফি, ঢাকায় নয়, গ্রামেই আয়। ২০টি হাটে বছরে ৳৭২ লাখ হবে।"
      ),
    },
    {
      tag: t("The national loss", "দেশের ক্ষতি"),
      value: t("$1.3–2.6B", "১৩০–২৬০ কোটি ডলার"),
      label: t("wasted after harvest each year", "প্রতি বছর ফসল তোলার পর নষ্ট হয়"),
      note: t(
        "The problem Shotej works on (Innovision / EKN, 2026).",
        "যে সমস্যা নিয়ে সতেজ কাজ করে (Innovision / EKN, 2026)।"
      ),
    },
  ];

  return (
    <section id="impact" className="scroll-mt-16 bg-brand-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Impact on Bangladesh", "বাংলাদেশে প্রভাব")}
          title={t("Measured with real numbers, not slogans", "স্লোগান নয়, আসল সংখ্যা দিয়ে মাপা")}
          light
        >
          <p>
            {t(
              "Each UN Sustainable Development Goal target is tracked with a number from real deliveries, compared with what would happen without Shotej.",
              "জাতিসংঘের টেকসই উন্নয়ন লক্ষ্যের প্রতিটি লক্ষ্য আসল ডেলিভারির সংখ্যা দিয়ে মাপা হয়, সতেজ না থাকলে কী হতো তার সঙ্গে তুলনা করে।"
            )}
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {sdgs.map((s) => (
            <div key={s.color} className="flex flex-col rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
              <div className="flex items-center gap-4 border-b border-white/10 p-6">
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg font-display text-lg font-semibold text-white ${s.color}`}
                >
                  {s.number}
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                    {t("UN SDG target", "জাতিসংঘ SDG লক্ষ্য")} · {s.role}
                  </p>
                  <p className="font-semibold leading-snug">{s.name}</p>
                </div>
              </div>
              <div className="space-y-4 p-6 text-sm">
                <div>
                  <p className="font-semibold text-brand-200">{t("How Shotej helps", "সতেজ কীভাবে সাহায্য করে")}</p>
                  <p className="mt-1 text-brand-50">{s.what}</p>
                </div>
                <div>
                  <p className="font-semibold text-brand-200">{t("How we measure it", "কীভাবে মাপা হয়")}</p>
                  <p className="mt-1 text-brand-50">{s.measure}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold">
              {t("What it means for the economy", "অর্থনীতির জন্য এর মানে")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-100">
              {t(
                "Money now lost to rotting crops stays in rural Bangladesh: with farmers, local markets and nearby factories. These are our estimates, at an average wholesale price of ৳45/kg.",
                "পচে যাওয়া ফসলে এখন যে টাকা হারায়, তা গ্রামীণ বাংলাদেশেই থাকে: কৃষক, স্থানীয় হাট আর কাছের কারখানার কাছে। এগুলো আমাদের হিসাব, গড় পাইকারি দাম ৳৪৫/কেজি ধরে।"
              )}
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {economy.map((m) => (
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

export function WhyDifferent() {
  const { t } = useT();
  const partly = t("Partly", "আংশিক");
  const some = t("Some", "কিছু");
  const compare: { feature: string; us: Cell; price: Cell; disease: Cell; trading: Cell }[] = [
    { feature: t("Shows how long crops will stay fresh", "ফসল কত দিন তাজা থাকবে দেখায়"), us: true, price: false, disease: false, trading: false },
    { feature: t("Sends older crops to factories, not the bin", "পুরোনো ফসল ফেলে না দিয়ে কারখানায় পাঠায়"), us: true, price: false, disease: false, trading: partly },
    { feature: t("Picks the buyer who pays most after transport", "পরিবহন বাদে বেশি দাম দেওয়া ক্রেতা বাছে"), us: true, price: false, disease: false, trading: partly },
    { feature: t("No machines, cold rooms or warehouses needed", "যন্ত্র, ঠান্ডা ঘর বা গুদাম লাগে না"), us: true, price: true, disease: true, trading: false },
    { feature: t("Works with weak or no internet", "দুর্বল বা ইন্টারনেট ছাড়াও চলে"), us: true, price: false, disease: some, trading: false },
    { feature: t("Farmer needs no smartphone", "কৃষকের স্মার্টফোন লাগে না"), us: true, price: false, disease: false, trading: t("Varies", "ভিন্ন ভিন্ন") },
    { feature: t("Checks quality from photos", "ছবি দেখে মান যাচাই"), us: true, price: false, disease: t("Disease only", "শুধু রোগ"), trading: t("By hand", "হাতে") },
    { feature: t("Shows daily market prices", "প্রতিদিনের বাজারদর দেখায়"), us: t("Phase 2", "দ্বিতীয় ধাপ"), price: true, disease: false, trading: some },
  ];
  const strengths = [
    {
      icon: Smartphone,
      title: t("AI runs on the phone", "এআই ফোনেই চলে"),
      body: t(
        "The checking model runs inside the phone's browser, so each scan costs nothing.",
        "যাচাইয়ের মডেল ফোনের ব্রাউজারেই চলে, তাই প্রতিবার যাচাইয়ে কোনো খরচ নেই।"
      ),
    },
    {
      icon: WifiOff,
      title: t("Works offline", "ইন্টারনেট ছাড়াও চলে"),
      body: t(
        "Scans are saved on the phone and sent when the signal comes back.",
        "যাচাই ফোনে জমা থাকে, নেটওয়ার্ক ফিরলে পাঠানো হয়।"
      ),
    },
    {
      icon: Landmark,
      title: t("৳0 to run the demo", "ডেমো চালাতে খরচ ৳০"),
      body: t(
        "Free hosting, free weather data and free computers for training. No hardware to buy.",
        "বিনামূল্যে হোস্টিং, আবহাওয়ার তথ্য আর প্রশিক্ষণের কম্পিউটার। কোনো যন্ত্র কিনতে হয় না।"
      ),
    },
  ];

  return (
    <section id="why" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Why Shotej", "কেন সতেজ")}
          title={t("Not just another price or plant-disease app", "শুধু দাম বা রোগ দেখার অ্যাপ নয়")}
        >
          <p>
            {t(
              "Most farming apps show the price or spot a sick plant. Neither fixes the real problem: crops that go bad before they're sold. Shotej works with markets and buyers that already exist, so it adds to services like iFarmer, Fashol and Agroshift instead of competing with them.",
              "বেশিরভাগ কৃষি অ্যাপ দাম দেখায় বা গাছের রোগ ধরে। কিন্তু আসল সমস্যা, বিক্রির আগেই ফসল নষ্ট হওয়া, কোনোটিই মেটায় না। সতেজ বিদ্যমান হাট আর ক্রেতাদের সঙ্গেই কাজ করে, তাই iFarmer, Fashol বা Agroshift-এর প্রতিযোগী নয়, বরং সহায়ক।"
            )}
          </p>
        </SectionHeading>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-left text-xs text-stone-500">
                <th className="px-5 py-4 font-medium">{t("What it does", "কী করে")}</th>
                <th className="bg-brand-50 px-4 py-4 text-center font-semibold text-brand-800">{t("Shotej", "সতেজ")}</th>
                <th className="px-4 py-4 text-center font-medium">{t("Price apps", "দামের অ্যাপ")}</th>
                <th className="px-4 py-4 text-center font-medium">{t("Plant-disease apps", "গাছের রোগের অ্যাপ")}</th>
                <th className="px-4 py-4 text-center font-medium">{t("Warehouse trading", "গুদামভিত্তিক ব্যবসা")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {compare.map((row) => (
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
          {t(
            "A general comparison by type of tool, from our own market research.",
            "আমাদের নিজস্ব বাজার গবেষণা থেকে, ধরন অনুযায়ী সাধারণ তুলনা।"
          )}
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {strengths.map((s) => (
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
  const { t } = useT();
  const rows = [
    [t("Lots a month (1 tonne each)", "মাসে লট (প্রতিটি ১ টন)"), t("120", "১২০"), t("3,000", "৩,০০০")],
    [t("Crops traded a month", "মাসে কেনাবেচা"), t("৳54 lakh", "৳৫৪ লাখ"), t("৳13.5 crore", "৳১৩.৫ কোটি")],
    [t("4% buyer fee", "ক্রেতার ৪% ফি"), t("৳2.16 lakh", "৳২.১৬ লাখ"), t("৳54 lakh", "৳৫৪ লাখ")],
    [t("Alert subscriptions", "সতর্কবার্তার সাবস্ক্রিপশন"), t("৳0.20 lakh", "৳০.২০ লাখ"), t("৳2 lakh", "৳২ লাখ")],
    [t("Running costs", "চালানোর খরচ"), t("৳1.15 lakh", "৳১.১৫ লাখ"), t("৳22 lakh", "৳২২ লাখ")],
  ];
  return (
    <section id="business" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={t("Business model", "ব্যবসার মডেল")}
            title={t("Free for farmers. Buyers pay a small fee.", "কৃষকের জন্য বিনামূল্যে। ক্রেতা দেন সামান্য ফি।")}
          >
            <p>
              {t(
                "Buyers pay a 4% fee on each delivery. That is much less than the 15–20% they lose today to spoiled stock and finding suppliers. They can also pay ৳10,000 a month to hear first about crops with less than 2 days left.",
                "প্রতিটি ডেলিভারিতে ক্রেতা ৪% ফি দেন। নষ্ট মাল আর সরবরাহকারী খুঁজতে তারা এখন যে ১৫–২০% হারান, তার চেয়ে এটা অনেক কম। চাইলে মাসে ৳১০,০০০ দিয়ে ২ দিনের কম সময় বাকি থাকা ফসলের খবর সবার আগে পেতে পারেন।"
              )}
            </p>
            <p className="mt-3">
              {t(
                "The buyer's payment is held safely and released 1–2 days after they scan the QR certificate, so Shotej never pays farmers from its own pocket first.",
                "ক্রেতার টাকা নিরাপদে জমা থাকে এবং QR সনদ স্ক্যান করার ১–২ দিন পর ছাড়া হয়, তাই সতেজকে নিজের পকেট থেকে আগে কৃষককে টাকা দিতে হয় না।"
              )}
            </p>
          </SectionHeading>
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-stone-200">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-left text-xs text-stone-500">
                <tr>
                  <th className="px-5 py-3 font-medium">{t("Per month", "প্রতি মাসে")}</th>
                  <th className="px-5 py-3 text-right font-medium">
                    {t("First-year test", "প্রথম বছরের পরীক্ষা")}
                    <br />
                    <span className="font-normal">{t("2 markets", "২টি হাট")}</span>
                  </th>
                  <th className="px-5 py-3 text-right font-medium">
                    {t("Year-3 plan", "তৃতীয় বছরের পরিকল্পনা")}
                    <br />
                    <span className="font-normal">{t("20 markets", "২০টি হাট")}</span>
                  </th>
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
                  <td className="px-5 py-3.5 font-semibold text-brand-900">{t("Money left after costs", "খরচের পর থাকে")}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-brand-900">
                    {t("৳1.21 lakh", "৳১.২১ লাখ")}{" "}
                    <span className="block text-xs font-normal text-brand-700">{t("about 51%", "প্রায় ৫১%")}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-brand-900">
                    {t("৳34 lakh", "৳৩৪ লাখ")}{" "}
                    <span className="block text-xs font-normal text-brand-700">{t("about 61%", "প্রায় ৬১%")}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-stone-400">
            {t(
              "Estimates. Lots of 1,000 kg at an average ৳45/kg. Costs include agent fees, field staff, SMS and payment fees, and online hosting.",
              "আনুমানিক হিসাব। প্রতি লট ১,০০০ কেজি, গড় ৳৪৫/কেজি। খরচে আছে এজেন্টের ফি, মাঠকর্মী, এসএমএস ও লেনদেনের ফি, আর অনলাইন হোস্টিং।"
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Roadmap */

export function Roadmap() {
  const { t } = useT();
  const roadmap = [
    {
      when: t("Dec 5, 2026", "৫ ডিসেম্বর ২০২৬"),
      title: t("Round 1 demo", "রাউন্ড ১ ডেমো"),
      body: t(
        "This website, with sample results, so judges can try every step.",
        "নমুনা ফলাফলসহ এই ওয়েবসাইট, যাতে বিচারকেরা প্রতিটি ধাপ চেষ্টা করে দেখতে পারেন।"
      ),
      status: t("Now", "এখন"),
    },
    {
      when: t("Dec 11–20", "১১–২০ ডিসেম্বর"),
      title: t("Working product", "চালু পণ্য"),
      body: t(
        "AI checking on the phone, live weather, saving without internet, a real buyer list and shareable QR certificates.",
        "ফোনে এআই যাচাই, লাইভ আবহাওয়া, ইন্টারনেট ছাড়া সংরক্ষণ, আসল ক্রেতার তালিকা আর শেয়ারযোগ্য QR সনদ।"
      ),
      status: t("Next", "এরপর"),
    },
    {
      when: t("2027 test", "২০২৭ পরীক্ষা"),
      title: t("Two markets", "দুটি হাট"),
      body: t(
        "A field test to measure food saved and farmer income against each market's starting point.",
        "প্রতিটি হাটের শুরুর অবস্থার তুলনায় কত খাবার বাঁচল আর কৃষকের আয় কত বাড়ল, তা মাপার মাঠ পরীক্ষা।"
      ),
      status: t("Planned", "পরিকল্পিত"),
    },
    {
      when: t("Phase 2", "দ্বিতীয় ধাপ"),
      title: t("Mango, loans and market prices", "আম, ঋণ ও বাজারদর"),
      body: t(
        "Mango for summer, sales records banks can use for loans, and daily government market prices (DAM) to check every offer is fair.",
        "গ্রীষ্মের জন্য আম, ব্যাংকের ঋণে কাজে লাগে এমন বিক্রির রেকর্ড, আর প্রতিটি দাম ন্যায্য কিনা যাচাইয়ে সরকারের (DAM) প্রতিদিনের বাজারদর।"
      ),
      status: t("Planned", "পরিকল্পিত"),
    },
  ];

  return (
    <section id="roadmap" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Roadmap", "পরিকল্পনা")}
          title={t("From demo to real markets", "ডেমো থেকে আসল হাটে")}
        />
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {roadmap.map((r, i) => (
            <li key={i} className="relative rounded-2xl border border-stone-200 bg-white p-6">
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
