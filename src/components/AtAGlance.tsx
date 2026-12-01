import { ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n";

/**
 * One-screen summary of the whole case, each point linking to its full section.
 * Written so a reader skimming for problem, market, business, technology and SDG
 * finds each answer in one sentence.
 */
export function AtAGlance() {
  const { t } = useT();
  const points = [
    {
      href: "#problem",
      label: t("Problem", "সমস্যা"),
      text: t(
        "20–44% of Bangladesh’s fruit and vegetables go to waste after harvest. With no cold storage, farmers must sell cheap before the crops rot.",
        "বাংলাদেশে ফসল তোলার পর ২০–৪৪% ফল ও সবজি নষ্ট হয়। ঠান্ডা ঘর না থাকায় পচে যাওয়ার আগেই কৃষককে কম দামে বিক্রি করতে হয়।"
      ),
    },
    {
      href: "#how",
      label: t("Solution", "সমাধান"),
      text: t(
        "A market agent takes 3 phone photos. Shotej grades the crate, shows the hours left, and finds the best buyer who can collect in time.",
        "হাটের এজেন্ট ফোনে ৩টি ছবি তোলেন। সতেজ ঝুড়ির গ্রেড দেয়, কত ঘণ্টা বাকি তা দেখায়, আর সময়মতো নিতে পারে এমন সেরা ক্রেতা খুঁজে দেয়।"
      ),
    },
    {
      href: "#who",
      label: t("Users", "ব্যবহারকারী"),
      text: t(
        "Market agents use it, buyers pay for it, and small farmers get a Bangla SMS with the price. Farmers need no smartphone.",
        "হাটের এজেন্টরা এটি ব্যবহার করেন, ক্রেতারা টাকা দেন, আর ছোট কৃষক বাংলায় এসএমএসে দাম পান। কৃষকের স্মার্টফোন লাগে না।"
      ),
    },
    {
      href: "#market",
      label: t("Market", "বাজার"),
      text: t(
        "৳5,062 crore of trade a year through 150 big rural markets. Year-1 test: 2 markets, ৳6.48 crore of trade.",
        "১৫০টি বড় গ্রামীণ হাটে বছরে ৳৫,০৬২ কোটি টাকার কেনাবেচা। প্রথম বছরের পরীক্ষা: ২টি হাট, ৳৬.৪৮ কোটি টাকা।"
      ),
    },
    {
      href: "#business",
      label: t("Business model", "ব্যবসার মডেল"),
      text: t(
        "Free for farmers. Buyers pay a 4% fee, plus optional ৳10,000/month alerts. About 51% margin in the first test. We own no warehouses or trucks.",
        "কৃষকের জন্য বিনামূল্যে। ক্রেতারা ৪% ফি দেন, চাইলে মাসে ৳১০,০০০ দিয়ে আগাম সতর্কবার্তা নেন। প্রথম পরীক্ষায় প্রায় ৫১% লাভ। আমাদের কোনো গুদাম বা ট্রাক কিনতে হয় না।"
      ),
    },
    {
      href: "#technology",
      label: t("Technology", "প্রযুক্তি"),
      text: t(
        "A small AI model (6 MB) runs on the phone and works without internet. A weather-based formula turns its grade into hours. ৳0 to run the demo.",
        "একটি ছোট এআই মডেল (৬ MB) ফোনেই চলে, ইন্টারনেট ছাড়াও কাজ করে। আবহাওয়াভিত্তিক হিসাবে গ্রেড থেকে ঘণ্টা বের হয়। ডেমো চালাতে খরচ ৳০।"
      ),
    },
    {
      href: "#impact",
      label: t("UN SDG", "জাতিসংঘ SDG"),
      text: t(
        "Target 12.3 (cut food waste) first, then 2.3 (farmer income) and 8.10 (access to loans), each measured with a number.",
        "প্রথমে লক্ষ্য ১২.৩ (খাদ্য অপচয় কমানো), তারপর ২.৩ (কৃষকের আয়) ও ৮.১০ (ঋণ পাওয়ার সুযোগ); প্রতিটি সংখ্যা দিয়ে মাপা হয়।"
      ),
    },
    {
      href: "#roadmap",
      label: t("Status", "অবস্থা"),
      text: t(
        "Round 1: a working demo with sample data. Dec 11–20: real AI grading, live weather and a database.",
        "রাউন্ড ১: নমুনা তথ্য দিয়ে চালু ডেমো। ১১–২০ ডিসেম্বর: আসল এআই গ্রেডিং, লাইভ আবহাওয়া ও ডেটাবেস।"
      ),
    },
  ];

  return (
    <section aria-labelledby="glance-title" className="border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2
          id="glance-title"
          className="font-display text-2xl font-semibold tracking-tight text-stone-900"
        >
          {t("Shotej at a glance", "এক নজরে সতেজ")}
        </h2>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li key={p.href} className="bg-white">
              <a href={p.href} className="group flex h-full flex-col p-5 hover:bg-brand-50/60">
                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {p.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-stone-700">{p.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
