import { AlertCircle, Scale, Truck, Users, Wallet } from "lucide-react";
import {
  CROPS,
  HUB_CRATES_TODAY,
  TRUCK_CAPACITY_KG,
  type BuyerBid,
  type HubCrate,
} from "@/data/mockData";
import { GRADE_INFO, rankBuyers } from "@/lib/display";
import { useT } from "@/lib/i18n";
import { CropIcon } from "./CropIcon";

interface PlacedCrate extends HubCrate {
  isYours: boolean;
  netPerKg: number;
  payoutTk: number;
  /** Hours the crate can wait at the hub before its truck must leave. */
  slackHours: number;
}

interface TruckLoad {
  buyer: BuyerBid;
  crates: PlacedCrate[];
  kg: number;
  leaveWithinHours: number;
  valueTk: number;
}

/**
 * Send each crate to its best buyer (same rules as "Check a crate"), then fill
 * trucks of up to 1,000 kg per buyer, most urgent crates first.
 */
function planTrucks(crates: (HubCrate & { isYours: boolean })[], bids: BuyerBid[]) {
  const byBuyer = new Map<string, { buyer: BuyerBid; crates: PlacedCrate[] }>();
  const unplaced: (HubCrate & { isYours: boolean })[] = [];

  for (const crate of crates) {
    const best = rankBuyers(bids, crate.cropId, crate.grade, crate.weightKg, crate.windowMinHours).find(
      (r) => r.fitsWindow
    );
    if (!best) {
      unplaced.push(crate);
      continue;
    }
    const entry = byBuyer.get(best.id) ?? { buyer: best, crates: [] };
    entry.crates.push({
      ...crate,
      netPerKg: best.netPerKg,
      payoutTk: best.netProfitTk,
      slackHours: crate.windowMinHours - best.requiredHours,
    });
    byBuyer.set(best.id, entry);
  }

  const trucks: TruckLoad[] = [];
  for (const { buyer, crates: list } of Array.from(byBuyer.values())) {
    const sorted = [...list].sort((a, b) => a.slackHours - b.slackHours);
    let current: PlacedCrate[] = [];
    let kg = 0;
    const close = () => {
      if (current.length === 0) return;
      trucks.push({
        buyer,
        crates: current,
        kg,
        leaveWithinHours: Math.min(...current.map((c) => c.slackHours)),
        valueTk: current.reduce((s, c) => s + c.payoutTk, 0),
      });
      current = [];
      kg = 0;
    };
    for (const c of sorted) {
      if (kg + c.weightKg > TRUCK_CAPACITY_KG) close();
      current.push(c);
      kg += c.weightKg;
    }
    close();
  }
  trucks.sort((a, b) => a.leaveWithinHours - b.leaveWithinHours);
  return { trucks, unplaced };
}

export function PoolingTab({
  bids,
  yourCrate,
}: {
  bids: BuyerBid[];
  yourCrate: HubCrate;
}) {
  const { t, num, tk } = useT();
  const crates = [
    { ...yourCrate, isYours: true },
    ...HUB_CRATES_TODAY.map((c) => ({ ...c, isYours: false })),
  ];
  const { trucks, unplaced } = planTrucks(crates, bids);
  const totalKg = crates.reduce((s, c) => s + c.weightKg, 0);
  const totalValue = trucks.reduce((s, tr) => s + tr.valueTk, 0);
  const cropName = (id: string) => {
    const crop = CROPS.find((c) => c.id === id);
    return crop ? t(crop.nameEn, crop.nameBn) : id;
  };
  const leaveLabel = (hours: number) => {
    const cls =
      hours <= 2
        ? "bg-red-50 text-red-800 ring-red-200"
        : hours <= 12
          ? "bg-amber-50 text-amber-800 ring-amber-200"
          : "bg-brand-50 text-brand-800 ring-brand-200";
    const text =
      hours <= 2
        ? t("Leave now", "এখনই ছাড়ুন")
        : t(`Leave within ${hours} h`, `${num(hours)} ঘণ্টার মধ্যে ছাড়ুন`);
    return { text, cls };
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h3 className="font-semibold text-stone-900">
              {t("Today's shared trucks at Bogura Hub #04", "Bogura Hub #04-এ আজকের শেয়ারের ট্রাক")}
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              {t(
                `A farmer with a few crates can't hire a truck alone. Shotej sends each crate to its best buyer, then puts crates going to the same buyer in one truck (up to ${num(TRUCK_CAPACITY_KG)} kg). Each truck leaves in time for its most urgent crate, and each farmer is paid for their own kilos.`,
                `কয়েক ঝুড়ি ফসল নিয়ে একজন কৃষক একা ট্রাক ভাড়া করতে পারেন না। সতেজ প্রতিটি ঝুড়ি তার সেরা ক্রেতার কাছে পাঠায়, আর একই ক্রেতার ঝুড়িগুলো এক ট্রাকে তোলে (সর্বোচ্চ ${num(TRUCK_CAPACITY_KG)} কেজি)। সবচেয়ে জরুরি ঝুড়ির সময় মেনে ট্রাক ছাড়ে, আর প্রত্যেক কৃষক নিজের কেজির টাকা পান।`
              )}
            </p>
          </div>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
            {t("Sample market data", "হাটের নমুনা তথ্য")}
          </span>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Users, label: t("Farmers", "কৃষক"), value: num(crates.length) },
            { icon: Truck, label: t("Shared trucks", "শেয়ারের ট্রাক"), value: num(trucks.length) },
            { icon: Scale, label: t("Crops checked", "যাচাই করা ফসল"), value: `${num(totalKg)} ${t("kg", "কেজি")}` },
            { icon: Wallet, label: t("Paid to farmers", "কৃষকদের প্রাপ্য"), value: tk(totalValue) },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-stone-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
                <s.icon className="h-3.5 w-3.5 text-brand-600" /> {s.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-stone-900">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-stone-500">
          {t(
            "Your crate from “Check a crate” is included and marked You. Change it there and the trucks here re-plan.",
            "“ঝুড়ি যাচাই”-এর আপনার ঝুড়িটিও এখানে আছে, “আপনি” লেখা দিয়ে। সেখানে বদলালে এখানকার ট্রাকও নতুন করে সাজানো হয়।"
          )}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {trucks.map((truck, i) => {
          const fill = Math.min(100, Math.round((truck.kg / TRUCK_CAPACITY_KG) * 100));
          const leave = leaveLabel(truck.leaveWithinHours);
          return (
            <section key={`${truck.buyer.id}-${i}`} className="rounded-2xl border border-stone-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                    {t("Truck", "ট্রাক")} {num(i + 1)} · {t(truck.buyer.tierLabel, truck.buyer.tierLabelBn)}
                  </p>
                  <p className="font-semibold text-stone-900">{truck.buyer.name}</p>
                  <p className="text-xs text-stone-500">{truck.buyer.location}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${leave.cls}`}>
                  {leave.text}
                </span>
              </div>
              <div className="px-5 pt-4">
                <div className="flex justify-between text-xs text-stone-600">
                  <span>
                    {t(
                      `${num(truck.kg)} of ${num(TRUCK_CAPACITY_KG)} kg`,
                      `${num(TRUCK_CAPACITY_KG)} কেজির মধ্যে ${num(truck.kg)} কেজি`
                    )}
                  </span>
                  <span>{t(`${fill}% full`, `${num(fill)}% ভরা`)}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-200">
                  <div
                    className={`h-full rounded-full ${fill >= 60 ? "bg-brand-600" : "bg-amber-500"}`}
                    style={{ width: `${fill}%` }}
                  />
                </div>
                {fill < 60 && (
                  <p className="mt-2 text-xs text-amber-800">
                    {t(
                      "Not full: add crates from a nearby market, or send a smaller van.",
                      "পুরো ভরা নয়: পাশের হাটের ঝুড়ি যোগ করুন, অথবা ছোট ভ্যানে পাঠান।"
                    )}
                  </p>
                )}
              </div>
              <ul className="divide-y divide-stone-100 px-5 py-2">
                {truck.crates.map((c) => (
                  <li key={c.farmer} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span className="flex items-center gap-2.5">
                      <CropIcon crop={c.cropId} className="h-6 w-6" />
                      <span>
                        <span className="font-medium text-stone-900">
                          {c.isYours ? t("You", "আপনি") : c.farmer}
                        </span>
                        <span className="text-stone-500">
                          {" "}
                          · {cropName(c.cropId)} · {num(c.weightKg)} {t("kg", "কেজি")} · {t("Grade", "গ্রেড")}{" "}
                          {GRADE_INFO[c.grade].letter}
                        </span>
                        {c.isYours && (
                          <span className="ml-1.5 rounded-full bg-brand-700 px-1.5 py-px text-[10px] font-semibold text-white">
                            {t("Your crate", "আপনার ঝুড়ি")}
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block font-semibold text-brand-800">{tk(c.payoutTk)}</span>
                      <span className="block text-[11px] text-stone-500">
                        {tk(c.netPerKg)}/{t("kg", "কেজি")}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {unplaced.length > 0 && (
        <div className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            {unplaced.map((c) => (c.isYours ? t("Your crate", "আপনার ঝুড়ি") : c.farmer)).join(", ")}:{" "}
            {t(
              "no buyer can collect this in time. The market agent arranges a local sale today.",
              "কোনো ক্রেতা সময়মতো নিতে পারবেন না। হাটের এজেন্ট আজই স্থানীয়ভাবে বিক্রির ব্যবস্থা করবেন।"
            )}
          </p>
        </div>
      )}
    </div>
  );
}
