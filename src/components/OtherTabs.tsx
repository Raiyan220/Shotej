import { QRCodeSVG } from "qrcode.react";
import { CheckCircle2, MapPin, RotateCcw, ShieldCheck } from "lucide-react";
import {
  CROPS,
  SDG_IMPACT_METRICS,
  type BuyerBid,
  type CropInfo,
  type GradeLetter,
  type SimulatedScanResult,
  type VerifiedLedgerEntry,
} from "@/data/mockData";
import { GRADE_INFO } from "@/lib/display";
import { useT } from "@/lib/i18n";
import { CropIcon } from "./CropIcon";

/* ---------------------------------------------------------------- Buyer prices */

export function BuyerPrices({
  bids,
  onBidChange,
  onReset,
}: {
  bids: BuyerBid[];
  onBidChange: (id: string, grade: GradeLetter, price: number | null) => void;
  onReset: () => void;
}) {
  const { t, num, tk } = useT();
  const grades: GradeLetter[] = ["A", "B", "C"];
  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 px-5 py-4">
        <div>
          <h3 className="font-semibold text-stone-900">{t("Today's buyer prices", "আজকের ক্রেতার দাম")}</h3>
          <p className="text-sm text-stone-500">
            {t(
              "Sample prices from buyers in and around Dhaka. Each buyer sets a price per kg for each grade; an empty box means they don't buy that grade. Change any price and the “Check a crate” result updates at once.",
              "ঢাকা ও আশপাশের ক্রেতাদের নমুনা দাম। প্রত্যেক ক্রেতা প্রতিটি গ্রেডের জন্য কেজিপ্রতি দাম ঠিক করেন; ঘর খালি মানে তিনি সেই গ্রেড কেনেন না। যেকোনো দাম বদলালে “ঝুড়ি যাচাই”-এর ফলাফল সঙ্গে সঙ্গে বদলে যায়।"
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> {t("Reset prices", "দাম আগের মতো করুন")}
        </button>
      </div>

      {CROPS.map((crop) => (
        <div key={crop.id} className="border-b border-stone-100 last:border-0">
          <div className="flex items-center gap-2 bg-stone-50 px-5 py-2.5">
            <CropIcon crop={crop.id} className="h-5 w-5" />
            <span className="text-sm font-semibold text-stone-800">
              {t(crop.nameEn, crop.nameBn)}{" "}
              <span className="font-normal text-stone-500">{t(crop.nameBn, crop.nameEn)}</span>
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="text-xs text-stone-500">
                  <th className="px-5 py-2 font-medium">{t("Buyer", "ক্রেতা")}</th>
                  <th className="px-3 py-2 font-medium">{t("Type", "ধরন")}</th>
                  <th className="px-3 py-2 font-medium">{t("Time needed", "সময় লাগে")}</th>
                  <th className="px-3 py-2 font-medium">{t("Transport", "পরিবহন")}</th>
                  {grades.map((g) => (
                    <th key={g} className="px-2 py-2 text-right font-medium">
                      {t("Grade", "গ্রেড")} {g}
                    </th>
                  ))}
                  <th className="pr-5" aria-hidden="true" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {bids
                  .filter((b) => b.cropId === crop.id)
                  .map((bid) => (
                    <tr key={bid.id}>
                      <td className="px-5 py-3">
                        <div className="font-medium text-stone-900">{bid.name}</div>
                        <div className="text-xs text-stone-500">{bid.location}</div>
                      </td>
                      <td className="px-3 py-3 text-stone-600">{t(bid.tierLabel, bid.tierLabelBn)}</td>
                      <td className="px-3 py-3 text-stone-600">
                        {num(bid.transitHours + bid.bufferHours)} {t("h", "ঘণ্টা")}
                      </td>
                      <td className="px-3 py-3 text-stone-600">
                        {tk(bid.transportCostPerKg)}/{t("kg", "কেজি")}
                      </td>
                      {grades.map((g) => (
                        <td key={g} className="px-2 py-3 text-right">
                          <div className="relative ml-auto w-24">
                            <span className="absolute inset-y-0 left-3 flex items-center text-sm text-stone-400">
                              ৳
                            </span>
                            <input
                              type="number"
                              min={0}
                              placeholder="—"
                              aria-label={t(
                                `Grade ${g} price per kg from ${bid.name}`,
                                `${bid.name}-এর গ্রেড ${g} কেজিপ্রতি দাম`
                              )}
                              value={bid.prices[g] ?? ""}
                              onChange={(e) =>
                                onBidChange(
                                  bid.id,
                                  g,
                                  e.target.value === "" ? null : Number(e.target.value)
                                )
                              }
                              className="w-full rounded-lg border border-stone-300 py-1.5 pl-7 pr-3 text-right text-sm font-semibold text-brand-800 placeholder:font-normal placeholder:text-stone-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                            />
                          </div>
                        </td>
                      ))}
                      <td className="pr-5" aria-hidden="true" />
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- Certificate tab */

export function Certificate({
  batchId,
  crop,
  scanResult,
  ledger,
  onVerify,
  justVerified,
}: {
  batchId: string;
  crop: CropInfo;
  scanResult: SimulatedScanResult;
  ledger: VerifiedLedgerEntry[];
  onVerify: () => void;
  justVerified: boolean;
}) {
  const { t, num, tk } = useT();
  const grade = GRADE_INFO[scanResult.grade];
  const rows: [string, string][] = [
    [t("Batch ID", "ব্যাচ নম্বর"), batchId],
    [t("Crop", "ফসল"), t(`${crop.nameEn} (${crop.nameBn})`, crop.nameBn)],
    [t("Quality grade", "মানের গ্রেড"), `${grade.letter}: ${t(grade.meaning, grade.meaningBn)}`],
    [
      t("Stays fresh for", "তাজা থাকবে"),
      t(
        `${scanResult.windowMinHours}–${scanResult.windowMaxHours} hours`,
        `${num(scanResult.windowMinHours)}–${num(scanResult.windowMaxHours)} ঘণ্টা`
      ),
    ],
    [t("Market", "হাট"), "Bogura Hub #04"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="bg-brand-800 px-5 py-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-200">
              {t("Shotej", "সতেজ")}
            </p>
            <h3 className="font-display text-xl font-semibold">{t("Quality certificate", "মানের সনদ")}</h3>
            <p className="text-xs text-brand-200">
              {t(
                "Goes with the crate. The buyer scans it when it arrives.",
                "ঝুড়ির সঙ্গে যায়। ক্রেতা পণ্য পেয়ে এটি স্ক্যান করেন।"
              )}
            </p>
          </div>

          <div className="p-5">
            <div className="flex items-start gap-5">
              <div className="rounded-xl border border-stone-200 p-2.5">
                {/* Round 1 has no live certificate pages, so the QR holds the details as plain text */}
                <QRCodeSVG
                  value={[
                    "Shotej Quality Certificate (Round 1 sample)",
                    `Batch: ${batchId}`,
                    "Market: Bogura Hub #04",
                    `Crop: ${crop.nameEn}`,
                    `Grade: ${grade.letter}`,
                    `Fresh for: ${scanResult.windowMinHours}-${scanResult.windowMaxHours} h (${scanResult.confidence} confidence)`,
                  ].join("\n")}
                  size={112}
                  fgColor="#15331E"
                />
              </div>
              <CropIcon crop={crop.id} className="h-10 w-10" />
            </div>

            <dl className="mt-5 divide-y divide-stone-100 text-sm">
              {rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-stone-500">{label}</dt>
                  <dd className="text-right font-medium text-stone-900">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-600">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
              {t(
                "Shows the market area only. No farmer name, phone number or exact location.",
                "শুধু হাটের এলাকা দেখায়। কৃষকের নাম, ফোন নম্বর বা সঠিক ঠিকানা থাকে না।"
              )}
            </p>

            <button
              type="button"
              onClick={onVerify}
              className="mt-5 w-full rounded-xl bg-brand-700 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-800"
            >
              {t("Buyer confirms delivery (sample)", "ক্রেতা পণ্য পাওয়া নিশ্চিত করেন (নমুনা)")}
            </button>
            {justVerified && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-brand-700">
                <CheckCircle2 className="h-4 w-4" />{" "}
                {t(
                  "Delivery confirmed and added to the sales record.",
                  "ডেলিভারি নিশ্চিত হয়েছে এবং বিক্রির রেকর্ডে যোগ হয়েছে।"
                )}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4">
            <h3 className="font-semibold text-stone-900">{t("Confirmed sales record", "নিশ্চিত বিক্রির রেকর্ড")}</h3>
            <p className="text-sm text-stone-500">
              {t(
                "Every confirmed delivery is saved and can't be changed. Later, farmers can show this record to a bank to get a loan.",
                "প্রতিটি নিশ্চিত ডেলিভারি সংরক্ষিত থাকে এবং বদলানো যায় না। পরে কৃষক এই রেকর্ড ব্যাংকে দেখিয়ে ঋণ নিতে পারবেন।"
              )}
            </p>
          </div>
          <ul className="divide-y divide-stone-100">
            {ledger.map((entry, i) => (
              <li
                key={`${entry.batchId}-${i}`}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div>
                  <div className="font-mono text-xs text-stone-500">{entry.batchId}</div>
                  <div className="font-semibold text-stone-900">{entry.cropName}</div>
                  <div className="mt-0.5 text-xs text-stone-500">
                    {t(
                      `${entry.weightKg} kg · Grade ${GRADE_INFO[entry.grade].letter} · Sold to ${entry.buyerName} · ${entry.verifiedAt}`,
                      `${num(entry.weightKg)} কেজি · গ্রেড ${GRADE_INFO[entry.grade].letter} · বিক্রি: ${entry.buyerName} · ${entry.verifiedAtBn}`
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg font-semibold text-brand-800">
                    {tk(entry.netProfitTk)}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-700">
                    <ShieldCheck className="h-3.5 w-3.5" /> {t("Confirmed", "নিশ্চিত")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Impact tab */

export function Impact({
  divertedKg,
  batchesVerified,
}: {
  divertedKg: number;
  batchesVerified: number;
}) {
  const { t, num, tk } = useT();
  const cards = [
    {
      goal: t("UN SDG 12.3", "জাতিসংঘ SDG ১২.৩"),
      title: t("Food saved from going bad", "নষ্ট হওয়া থেকে বাঁচানো খাবার"),
      value: t(`${num(divertedKg)} kg`, `${num(divertedKg)} কেজি`),
      body: t(
        `Crops with less than 2 days left that went to factories instead of rotting, compared with the market's usual ${SDG_IMPACT_METRICS.sdg123BaselineSpoilagePct}% loss.`,
        `২ দিনের কম সময় বাকি থাকা যে ফসল পচে না গিয়ে কারখানায় গেছে; হাটের স্বাভাবিক ${num(SDG_IMPACT_METRICS.sdg123BaselineSpoilagePct)}% ক্ষতির সঙ্গে তুলনা করে।`
      ),
    },
    {
      goal: t("UN SDG 2.3", "জাতিসংঘ SDG ২.৩"),
      title: t("Extra income for farmers", "কৃষকের বাড়তি আয়"),
      value: `+${tk(SDG_IMPACT_METRICS.sdg23AvgUpliftTkPerKg)}/${t("kg", "কেজি")}`,
      body: t(
        `Compared with the ৳${SDG_IMPACT_METRICS.sdg23DistressBaselineTkPerKg}/kg a farmer usually gets when forced to sell in a hurry, after transport and fees.`,
        `তাড়াহুড়োয় বিক্রি করলে কৃষক সাধারণত যে ${tk(SDG_IMPACT_METRICS.sdg23DistressBaselineTkPerKg)}/কেজি পান, তার তুলনায়; পরিবহন ও ফি বাদ দিয়ে।`
      ),
    },
    {
      goal: t("UN SDG 8.10 · Phase 2", "জাতিসংঘ SDG ৮.১০ · দ্বিতীয় ধাপ"),
      title: t("Sales record for loans", "ঋণের জন্য বিক্রির রেকর্ড"),
      value: t(`${batchesVerified} batches`, `${num(batchesVerified)}টি ব্যাচ`),
      body: t(
        "Confirmed deliveries build a record that farmers can show a bank, so they can borrow without land as security.",
        "নিশ্চিত ডেলিভারি থেকে এমন রেকর্ড তৈরি হয় যা কৃষক ব্যাংকে দেখাতে পারেন, ফলে জমি বন্ধক না রেখেই ঋণ নিতে পারেন।"
      ),
    },
  ];

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.goal} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
              {c.goal}
            </span>
            <h3 className="mt-4 text-sm font-semibold text-stone-600">{c.title}</h3>
            <p className="mt-1 font-display text-4xl font-semibold tracking-tight text-stone-900">
              {c.value}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-stone-500">
        {t(
          "All numbers here are samples for the Round 1 demo. They go up when you confirm deliveries on the Certificate tab.",
          "এখানের সব সংখ্যা রাউন্ড ১ ডেমোর নমুনা। সনদ ট্যাবে ডেলিভারি নিশ্চিত করলে সংখ্যাগুলো বাড়ে।"
        )}
      </p>
    </div>
  );
}
