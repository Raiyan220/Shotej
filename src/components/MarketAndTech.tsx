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
import { useT } from "@/lib/i18n";
import { CropIcon } from "./CropIcon";
import { SectionHeading, Source } from "./StorySections";

/* ------------------------------------------------------------------ Market */

export function MarketSection() {
  const { t } = useT();
  const funnel = [
    {
      tag: t("Size of the problem", "সমস্যার আকার"),
      value: t("$1.3–2.6B", "১৩০–২৬০ কোটি ডলার"),
      unit: t("a year", "প্রতি বছর"),
      label: t(
        "Fruit and vegetables wasted after harvest in Bangladesh",
        "বাংলাদেশে ফসল তোলার পর নষ্ট হওয়া ফল ও সবজি"
      ),
      note: "Innovision / EKN, 2026",
      width: "w-full",
    },
    {
      tag: t("Market we can serve", "আমরা যে বাজারে কাজ করতে পারি"),
      value: t("৳5,062 Cr", "৳৫,০৬২ কোটি"),
      unit: t("of trade a year", "বছরে কেনাবেচা"),
      label: t(
        "150 big collection markets × 25 t a day × 300 days × ৳45/kg",
        "১৫০টি বড় হাট × দিনে ২৫ টন × ৩০০ দিন × ৳৪৫/কেজি"
      ),
      note: t("৳202.5 Cr a year in income at a 4% fee", "৪% ফি ধরে বছরে ৳২০২.৫ কোটি আয়"),
      width: "w-full sm:w-[88%]",
    },
    {
      tag: t("First-year test", "প্রথম বছরের পরীক্ষা"),
      value: t("৳6.48 Cr", "৳৬.৪৮ কোটি"),
      unit: t("of trade", "কেনাবেচা"),
      label: t("2 markets × 2 lots a day × 1 tonne, all year", "২টি হাট × দিনে ২ লট × ১ টন, সারা বছর"),
      note: t("৳28.3 lakh income, including 2 subscriptions", "২টি সাবস্ক্রিপশনসহ ৳২৮.৩ লাখ আয়"),
      width: "w-full sm:w-[76%]",
    },
  ];

  const segments = [
    {
      role: t("Who pays", "কে টাকা দেয়"),
      who: t("Crop buyers", "ফসলের ক্রেতা"),
      detail: t(
        "Supermarkets, wholesalers, restaurants and hotels, and factories making sauce, juice, jam and cakes. They pay because spoiled stock and finding suppliers already cost them 15–20%.",
        "সুপারমার্কেট, পাইকার, রেস্তোরাঁ ও হোটেল, আর সস, জুস, জ্যাম ও কেকের কারখানা। নষ্ট মাল আর সরবরাহকারী খুঁজতে তাদের এখনই ১৫–২০% খরচ হয়, তাই তারা টাকা দেন।"
      ),
    },
    {
      role: t("Who uses it", "কে ব্যবহার করে"),
      who: t("Agents at Upazila markets", "উপজেলার হাটের এজেন্ট"),
      detail: t(
        "People who already collect crates from farmers at village markets. Shotej gives them a checking tool and a fixed fee per lot.",
        "যারা এখনই গ্রামের হাটে কৃষকের কাছ থেকে ঝুড়ি সংগ্রহ করেন। সতেজ তাদের যাচাইয়ের একটি উপায় আর প্রতি লটে নির্দিষ্ট ফি দেয়।"
      ),
    },
    {
      role: t("Who gains most", "সবচেয়ে বেশি লাভ কার"),
      who: t("Small farmers", "ছোট কৃষক"),
      detail: t(
        "Tomato, banana and guava growers with a few crates and no cold storage. They don't need anything new: they get an SMS with the price.",
        "কয়েক ঝুড়ি টমেটো, কলা বা পেয়ারা আছে কিন্তু ঠান্ডা ঘর নেই এমন কৃষক। তাদের নতুন কিছু লাগে না: এসএমএসে দাম জেনে যান।"
      ),
    },
  ];

  const seasons = [
    { crop: "tomato" as const, name: t("Tomato", "টমেটো"), months: t("Winter peak (Nov–Mar)", "শীতে বেশি (নভেম্বর–মার্চ)") },
    { crop: "banana" as const, name: t("Banana", "কলা"), months: t("All year", "সারা বছর") },
    { crop: "guava" as const, name: t("Guava", "পেয়ারা"), months: t("Jul–Sep and Feb–Mar", "জুলাই–সেপ্টেম্বর ও ফেব্রুয়ারি–মার্চ") },
    { crop: "mango" as const, name: t("Mango (Phase 2)", "আম (দ্বিতীয় ধাপ)"), months: t("Summer (May–Aug)", "গ্রীষ্ম (মে–আগস্ট)") },
  ];

  return (
    <section id="market" className="scroll-mt-16 bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Market and customers", "বাজার ও গ্রাহক")}
          title={t(
            "A big market we can reach through markets that already exist",
            "বিদ্যমান হাটের মাধ্যমেই পৌঁছানো যায় এমন বড় বাজার"
          )}
        >
          <p>
            {t(
              "We don't need to build warehouses or sign up farmers one by one. The markets, agents and buyers already exist; Shotej makes selling between them faster and fairer. Numbers below use an average wholesale price of ৳45/kg.",
              "আমাদের গুদাম বানাতে বা একজন একজন করে কৃষক যোগ করতে হয় না। হাট, এজেন্ট আর ক্রেতা আগে থেকেই আছে; সতেজ তাদের মধ্যে বেচাকেনা দ্রুত ও ন্যায্য করে। নিচের সংখ্যাগুলো গড় পাইকারি দাম ৳৪৫/কেজি ধরে।"
            )}
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {funnel.map((f, i) => (
              <div
                key={i}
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
              {t(
                "The size of the problem is the value lost each year, not money we can earn. The market and test numbers are our estimates.",
                "সমস্যার আকার মানে প্রতি বছর যে মূল্য হারায়, আমাদের আয় নয়। বাজার আর পরীক্ষার সংখ্যাগুলো আমাদের হিসাব।"
              )}
            </Source>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-semibold text-stone-900">{t("Our customers", "আমাদের গ্রাহক")}</h3>
            <ul className="mt-4 space-y-4">
              {segments.map((s) => (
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
              <MapPin className="h-4 w-4 text-brand-600" /> {t("Where we start", "কোথা থেকে শুরু")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {t(
                "Two test markets, then the big collection markets that supply Dhaka: Bogura, Rajshahi, Jessore, Tangail, Cumilla and Munshiganj. Each new market needs only an agent with a phone, so growing is fast and cheap.",
                "দুটি পরীক্ষামূলক হাট, তারপর ঢাকায় ফসল পাঠানো বড় হাটগুলো: বগুড়া, রাজশাহী, যশোর, টাঙ্গাইল, কুমিল্লা ও মুন্সিগঞ্জ। নতুন হাটে শুধু ফোনসহ একজন এজেন্ট লাগে, তাই বাড়ানো দ্রুত ও সস্তা।"
              )}
            </p>
            <ol className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              {[
                [t("Year 1", "১ম বছর"), t("2 markets", "২টি হাট")],
                [t("Year 3", "৩য় বছর"), t("20 markets", "২০টি হাট")],
                [t("Full reach", "পূর্ণ বিস্তার"), t("150 markets", "১৫০টি হাট")],
              ].map(([when, what]) => (
                <li key={when} className="rounded-lg bg-stone-50 px-2 py-3">
                  <div className="font-semibold text-stone-900">{what}</div>
                  <div className="text-stone-500">{when}</div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="font-semibold text-stone-900">
              {t("Income all year, not just one season", "শুধু এক মৌসুম নয়, সারা বছর আয়")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {t(
                "The three first crops are harvested at different times, and mango fills the summer, so markets have crops to check every month.",
                "প্রথম তিনটি ফসল ভিন্ন ভিন্ন সময়ে ওঠে, আর গ্রীষ্মে আম আসে, তাই হাটে প্রতি মাসেই যাচাইয়ের মতো ফসল থাকে।"
              )}
            </p>
            <ul className="mt-4 divide-y divide-stone-100">
              {seasons.map((s) => (
                <li key={s.crop} className="flex items-center justify-between gap-3 py-2 text-sm">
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

export function TechnologySection() {
  const { t } = useT();
  const pipeline = [
    {
      icon: Camera,
      title: t("3 live photos", "৩টি সরাসরি ছবি"),
      body: t(
        "Top, middle and a random handful. Old photos from the gallery are not allowed.",
        "ওপর, মাঝ আর এলোমেলো এক মুঠো। গ্যালারির পুরোনো ছবি চলবে না।"
      ),
    },
    {
      icon: Cpu,
      title: t("AI on the phone", "ফোনেই এআই"),
      body: t(
        "A small 6 MB model (MobileNetV3) checks the crop and its quality in a split second (30–50 ms), and rejects photos that aren't crops.",
        "ছোট ৬ MB মডেল (MobileNetV3) চোখের পলকে (৩০–৫০ মিলিসেকেন্ডে) ফসল ও তার মান যাচাই করে, আর ফসল নয় এমন ছবি বাদ দেয়।"
      ),
    },
    {
      icon: Timer,
      title: t("Freshness timer", "তাজা থাকার হিসাব"),
      body: t(
        "Uses the coming hours of temperature and humidity to work out when the crops will go bad.",
        "সামনের ঘণ্টাগুলোর তাপমাত্রা ও আর্দ্রতা দেখে হিসাব করে ফসল কখন নষ্ট হবে।"
      ),
    },
    {
      icon: Route,
      title: t("Buyer finder", "ক্রেতা খোঁজা"),
      body: t(
        "Drops buyers who can't collect in time, then sorts the rest by price minus transport.",
        "সময়মতো নিতে পারবেন না এমন ক্রেতা বাদ দেয়, বাকিদের দাম থেকে পরিবহন খরচ বাদ দিয়ে সাজায়।"
      ),
    },
    {
      icon: QrCode,
      title: t("QR certificate", "QR সনদ"),
      body: t(
        "Saved on the phone without internet and sent later. The buyer scans it when the crops arrive.",
        "ইন্টারনেট ছাড়াই ফোনে জমা থাকে, পরে পাঠানো হয়। ফসল পৌঁছালে ক্রেতা স্ক্যান করেন।"
      ),
    },
  ];

  const stack = [
    { icon: Cpu, name: "onnxruntime-web", role: t("Runs the AI in the browser", "ব্রাউজারে এআই চালায়") },
    { icon: CloudSun, name: "Open-Meteo", role: t("Free 5-day weather", "বিনামূল্যে ৫ দিনের আবহাওয়া") },
    { icon: Database, name: "Supabase", role: t("Saves batches, prices, certificates", "ব্যাচ, দাম ও সনদ সংরক্ষণ") },
    { icon: Route, name: "Next.js PWA", role: t("Installs like an app, works offline", "অ্যাপের মতো ইনস্টল হয়, অফলাইনে চলে") },
  ];

  const datasets = [
    {
      name: "SAU Dhaka Tomato dataset",
      detail: t("2,986 Bangladeshi tomato photos (Data in Brief, 2023)", "বাংলাদেশের ২,৯৮৬টি টমেটোর ছবি (Data in Brief, 2023)"),
    },
    {
      name: "FruitNet",
      detail: t("2,485 banana and 2,429 guava phone photos, good / mixed / bad", "ফোনে তোলা ২,৪৮৫টি কলা ও ২,৪২৯টি পেয়ারার ছবি, ভালো / মিশ্র / খারাপ"),
    },
    {
      name: "Banana & Guava dataset",
      detail: t("1,738 sunlight photos graded A / B / defect (2024)", "রোদে তোলা ১,৭৩৮টি ছবি, A / B / ত্রুটি গ্রেডে ভাগ করা (2024)"),
    },
    {
      name: t("Our own Dhaka photos", "ঢাকায় আমাদের নিজের ছবি"),
      detail: t(
        "30–50 bazar photos per crop, kept out of training to test fairly",
        "প্রতি ফসলে বাজারের ৩০–৫০টি ছবি, সৎ পরীক্ষার জন্য প্রশিক্ষণে ব্যবহার করা হয় না"
      ),
    },
  ];

  return (
    <section id="technology" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={t("Technology", "প্রযুক্তি")}
          title={t("Real AI on a basic phone, at almost no cost", "সাধারণ ফোনেই আসল এআই, প্রায় বিনা খরচে")}
        >
          <p>
            {t(
              "This is not just a chatbot. A small picture-checking AI runs on the agent's phone, and a science-based formula turns its result into hours of freshness. Round 1 is a demo; the parts below are built on Dec 11–20.",
              "এটা শুধু চ্যাটবট নয়। ছবি যাচাইয়ের একটি ছোট এআই এজেন্টের ফোনেই চলে, আর বিজ্ঞানভিত্তিক হিসাবে তার ফল থেকে কত ঘণ্টা তাজা থাকবে বের হয়। রাউন্ড ১ একটি ডেমো; নিচের অংশগুলো তৈরি হবে ১১–২০ ডিসেম্বর।"
            )}
          </p>
        </SectionHeading>

        <ol className="mt-10 grid gap-3 lg:grid-cols-5">
          {pipeline.map((p, i) => (
            <li key={i} className="relative">
              <div className="rounded-2xl border border-stone-200 bg-canvas p-5 lg:h-full">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-700 text-white">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-stone-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{p.body}</p>
              </div>
              {i < pipeline.length - 1 && (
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
            <span className="font-semibold">{t("Knows the season:", "মৌসুম চেনে:")}</span>{" "}
            {t(
              "the app knows today's Bangladeshi season (Rabi, Kharif-1, Kharif-2) and pays more attention to crops in season, so it doesn't mix up look-alike crops. Stored crops can still be checked any time.",
              "অ্যাপটি আজকের মৌসুম (রবি, খরিফ-১, খরিফ-২) জানে এবং মৌসুমের ফসলে বেশি গুরুত্ব দেয়, তাই দেখতে এক রকম ফসল গুলিয়ে ফেলে না। গুদামে রাখা ফসল যেকোনো সময় যাচাই করা যায়।"
            )}
          </p>
          <p>
            <span className="font-semibold">{t("Easy to add crops:", "নতুন ফসল যোগ করা সহজ:")}</span>{" "}
            {t(
              "from Phase 2 the AI first finds the crop, then a small part for that crop grades it. Adding mango means new photos and one new part, not starting over.",
              "দ্বিতীয় ধাপ থেকে এআই আগে ফসল চেনে, তারপর সেই ফসলের ছোট একটি অংশ গ্রেড দেয়। আম যোগ করতে নতুন ছবি আর একটি নতুন অংশ লাগে, সব আবার শুরু করতে হয় না।"
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl bg-brand-900 p-6 text-white lg:col-span-7">
            <h3 className="font-display text-xl font-semibold">
              {t("How we work out the hours", "ঘণ্টার হিসাব কীভাবে হয়")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              {t(
                "Each crop lasts a known time at 20°C. The AI's freshness score tells us how much of that time is left. Heat makes crops go bad faster (every 10°C about doubles the speed, using crop values from UC Davis research), so we count the hours down using the real weather forecast. We don't subtract the days since harvest separately, because the photos already show the ageing.",
                "প্রতিটি ফসল ২০°C-এ নির্দিষ্ট সময় টেকে। এআইয়ের তাজা থাকার নম্বর বলে সেই সময়ের কতটা বাকি। গরমে ফসল দ্রুত নষ্ট হয় (UC Davis গবেষণার ফসলভিত্তিক মান অনুযায়ী প্রতি ১০°C-এ গতি প্রায় দ্বিগুণ), তাই আসল আবহাওয়ার পূর্বাভাস ধরে ঘণ্টা গুনে কমানো হয়। ফসল তোলার পর কত দিন গেছে তা আলাদা করে বাদ দেওয়া হয় না, কারণ ছবিতেই তা বোঝা যায়।"
              )}
            </p>
            <div className="mt-5 rounded-xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-300">
                {t("Example: tomatoes in an open truck", "উদাহরণ: খোলা ট্রাকে টমেটো")}
              </p>
              <ol className="mt-3 space-y-2 text-sm text-brand-50">
                <li>
                  <span className="text-brand-300">{t("1.", "১.")}</span>{" "}
                  {t("Freshness 56/100 × 144 hours normal life =", "তাজা নম্বর ৫৬/১০০ × স্বাভাবিক আয়ু ১৪৪ ঘণ্টা =")}{" "}
                  <strong className="text-white">{t("81 hours left at 20°C", "২০°C-এ ৮১ ঘণ্টা বাকি")}</strong>
                </li>
                <li>
                  <span className="text-brand-300">{t("2.", "২.")}</span>{" "}
                  {t("24°C day + 4°C in the truck = 28°C, so it goes bad", "দিনে ২৪°C + ট্রাকে ৪°C = ২৮°C, তাই নষ্ট হয়")}{" "}
                  <strong className="text-white">{t("1.95× faster", "১.৯৫ গুণ দ্রুত")}</strong>
                </li>
                <li>
                  <span className="text-brand-300">{t("3.", "৩.")}</span> {t("81 ÷ 1.95 ≈", "৮১ ÷ ১.৯৫ ≈")}{" "}
                  <strong className="text-white">{t("41 hours", "৪১ ঘণ্টা")}</strong>
                  {t("; the 3 photos agree, so ±15% gives", "; ৩টি ছবি মিলেছে, তাই ±১৫% ধরে")}{" "}
                  <strong className="text-white">{t("35–48 hours", "৩৫–৪৮ ঘণ্টা")}</strong>
                </li>
                <li>
                  <span className="text-brand-300">{t("4.", "৪.")}</span>{" "}
                  {t(
                    "Too short for a supermarket, so it goes to the best-paying local buyer or factory today",
                    "সুপারমার্কেটের জন্য সময় কম, তাই আজই সবচেয়ে বেশি দাম দেওয়া স্থানীয় ক্রেতা বা কারখানায় যায়"
                  )}
                </li>
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-stone-200 p-6">
              <h3 className="font-semibold text-stone-900">{t("Photos the AI learns from", "এআই যে ছবি থেকে শেখে")}</h3>
              <ul className="mt-3 space-y-3">
                {datasets.map((d) => (
                  <li key={d.name} className="text-sm">
                    <p className="font-medium text-stone-800">{d.name}</p>
                    <p className="text-stone-500">{d.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-stone-200 p-6">
              <h3 className="font-semibold text-stone-900">{t("Built on free, trusted tools", "বিনামূল্যের নির্ভরযোগ্য টুলে তৈরি")}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {stack.map((s) => (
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
                {t(
                  "৳0 to run the demo on free plans. About $75 a month when it's real, already counted in our running costs.",
                  "বিনামূল্যের প্ল্যানে ডেমো চালাতে খরচ ৳০। আসল চালুর পর মাসে প্রায় ৭৫ ডলার, যা আমাদের চালানোর খরচে ধরা আছে।"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
