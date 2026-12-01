import { useEffect, useState, type RefObject } from "react";
import {
  AlertCircle,
  CalendarDays,
  Camera,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageSquareText,
  ScanSearch,
  TrendingUp,
  Truck,
} from "lucide-react";
import {
  CROPS,
  CROP_CATALOG,
  HANDLING_MODES,
  SEASONS,
  type CropId,
  type HandlingMode,
  type SeasonId,
  type SimulatedScanResult,
} from "@/data/mockData";
import {
  CONFIDENCE_BN,
  GRADE_INFO,
  TONE_CLASSES,
  cropPlural,
  cropsForSeason,
  currentSeason,
  formatMonths,
  freshnessAdvice,
  hoursToDays,
  hoursToDaysBn,
  type RankedRoute,
} from "@/lib/display";
import { toBnDigits, useT } from "@/lib/i18n";
import { CropIcon } from "./CropIcon";

type PhotoSlot = "top" | "mid" | "random";

/** Marks a photo slot filled by the built-in sample, shown as "Sample photo" in either language. */
export const SAMPLE_PHOTO = "__sample__";

interface Props {
  selectedCrop: CropId;
  onSelectCrop: (crop: CropId) => void;
  batchWeightKg: number;
  onWeightChange: (kg: number) => void;
  handlingMode: HandlingMode;
  onHandlingChange: (mode: HandlingMode) => void;
  samplePreset: "fresh" | "aging";
  onLoadSample: (preset: "fresh" | "aging") => void;
  photos: Record<PhotoSlot, string | null>;
  onPhotoUpload: (slot: PhotoSlot, fileName: string) => void;
  isScanning: boolean;
  onRunScan: () => void;
  scanResult: SimulatedScanResult;
  rankedRoutes: RankedRoute[];
  resultRef: RefObject<HTMLDivElement>;
}

function FieldLabel({ step, title, hint }: { step: string; title: string; hint?: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-center gap-2">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-700 text-[11px] font-semibold text-white">
          {step}
        </span>
        <span className="text-sm font-semibold text-stone-900">{title}</span>
      </div>
      {hint && <p className="ml-7 mt-0.5 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

export function CheckCrate(props: Props) {
  const {
    selectedCrop,
    onSelectCrop,
    batchWeightKg,
    onWeightChange,
    handlingMode,
    onHandlingChange,
    samplePreset,
    onLoadSample,
    photos,
    onPhotoUpload,
    isScanning,
    onRunScan,
    scanResult,
    rankedRoutes,
    resultRef,
  } = props;
  const { t } = useT();

  const photoSlots: { key: PhotoSlot; label: string }[] = [
    { key: "top", label: t("Top", "ওপরে") },
    { key: "mid", label: t("Middle", "মাঝে") },
    { key: "random", label: t("Random handful", "এলোমেলো মুঠো") },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4">
            <h3 className="font-semibold text-stone-900">{t("About the crate", "ঝুড়ির তথ্য")}</h3>
            <p className="text-sm text-stone-500">
              {t("Filled in by the market agent.", "হাটের এজেন্ট পূরণ করেন।")}
            </p>
          </div>

          <div className="space-y-7 p-5">
            <CropPicker selectedCrop={selectedCrop} onSelectCrop={onSelectCrop} />

            <div>
              <FieldLabel step={t("2", "২")} title={t("Weight", "ওজন")} />
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={batchWeightKg}
                  aria-label={t("Weight in kg", "ওজন (কেজি)")}
                  onChange={(e) => onWeightChange(Math.max(1, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2.5 pr-14 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                />
                <span className="absolute inset-y-0 right-3 flex items-center text-sm text-stone-500">
                  {t("kg", "কেজি")}
                </span>
              </div>
            </div>

            <div>
              <FieldLabel
                step={t("3", "৩")}
                title={t("Where will the crate be kept?", "ঝুড়িটি কোথায় রাখা হবে?")}
                hint={t("Heat makes crops spoil faster.", "গরমে ফসল তাড়াতাড়ি নষ্ট হয়।")}
              />
              <div className="space-y-2">
                {HANDLING_MODES.map((m) => {
                  const active = handlingMode === m.id;
                  return (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition ${
                        active
                          ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600"
                          : "border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="handling"
                        value={m.id}
                        checked={active}
                        onChange={() => onHandlingChange(m.id)}
                        className="mt-0.5 accent-brand-700"
                      />
                      <span className="flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-stone-900">
                            {t(m.label, m.labelBn)}
                          </span>
                          <span className="text-[11px] font-medium text-stone-500">
                            {t(m.effect, m.effectBn)}
                          </span>
                        </span>
                        <span className="block text-xs text-stone-500">
                          {t(m.description, m.descriptionBn)}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <FieldLabel
                step={t("4", "৪")}
                title={t("Take 3 photos of the crate", "ঝুড়ির ৩টি ছবি তুলুন")}
                hint={t(
                  "Photos from different layers stop bad fruit hiding under good fruit.",
                  "বিভিন্ন স্তরের ছবিতে ভালো ফলের নিচে খারাপ ফল লুকানো যায় না।"
                )}
              />
              <div className="grid grid-cols-3 gap-2">
                {photoSlots.map((slot) => {
                  const value = photos[slot.key];
                  return (
                    <label
                      key={slot.key}
                      className={`flex cursor-pointer flex-col items-center rounded-xl border border-dashed px-2 py-3 text-center transition hover:border-brand-500 hover:bg-brand-50/50 ${
                        value ? "border-brand-300 bg-brand-50/40" : "border-stone-300"
                      }`}
                    >
                      {value ? (
                        <CheckCircle2 className="h-5 w-5 text-brand-600" />
                      ) : (
                        <Camera className="h-5 w-5 text-stone-400" />
                      )}
                      <span className="mt-1.5 text-xs font-medium text-stone-800">{slot.label}</span>
                      <span className="mt-0.5 w-full truncate text-[11px] text-stone-500">
                        {value === SAMPLE_PHOTO
                          ? t("Sample photo", "নমুনা ছবি")
                          : (value ?? t("Tap to add", "ছবি দিতে চাপুন"))}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onPhotoUpload(slot.key, file.name);
                        }}
                      />
                    </label>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-stone-500">
                  {t("No crate nearby? Try a sample:", "হাতে ঝুড়ি নেই? নমুনা দেখুন:")}
                </span>
                {(
                  [
                    { id: "fresh", label: t("Fresh crate", "তাজা ঝুড়ি") },
                    { id: "aging", label: t("Older crate", "পুরোনো ঝুড়ি") },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onLoadSample(p.id)}
                    aria-pressed={samplePreset === p.id}
                    className={`rounded-full px-3 py-1 font-medium ring-1 ring-inset transition ${
                      samplePreset === p.id
                        ? "bg-stone-900 text-white ring-stone-900"
                        : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onRunScan}
              disabled={isScanning}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-70"
            >
              {isScanning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />{" "}
                  {t("Checking the photos…", "ছবি যাচাই হচ্ছে…")}
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" /> {t("Check freshness", "তাজা কিনা যাচাই করুন")}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div ref={resultRef} className="scroll-mt-24 space-y-6 lg:col-span-7">
        <ShelfLifeResult scanResult={scanResult} isScanning={isScanning} />
        <BuyerMatches routes={rankedRoutes} scanResult={scanResult} weightKg={batchWeightKg} />
        <FarmerOutcome routes={rankedRoutes} scanResult={scanResult} weightKg={batchWeightKg} />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Crop picker */

type SeasonChoice = "auto" | SeasonId | "all";

function CropPicker({
  selectedCrop,
  onSelectCrop,
}: {
  selectedCrop: CropId;
  onSelectCrop: (crop: CropId) => void;
}) {
  const { t, bn, num } = useT();
  const [choice, setChoice] = useState<SeasonChoice>("auto");
  // Detect the season in the browser after load, so the static page never
  // disagrees with the visitor's own date.
  const [detected, setDetected] = useState<SeasonId | null>(null);
  useEffect(() => setDetected(currentSeason()), []);

  const season: SeasonId | "all" = choice === "auto" ? (detected ?? "all") : choice;
  const seasonInfo = season === "all" ? null : SEASONS.find((s) => s.id === season)!;
  const inSeason = cropsForSeason(season);
  const inSeasonIds = new Set(inSeason.map((c) => c.id));
  const comingSoon = inSeason.filter((c) => c.status !== "live");
  const detectedInfo = detected ? SEASONS.find((s) => s.id === detected)! : null;
  const sName = (s: (typeof SEASONS)[number]) => t(s.nameEn, s.nameBn);
  const sRange = (s: (typeof SEASONS)[number]) => t(s.range, s.rangeBn);

  const badges = {
    next: { label: t("Phase 2", "দ্বিতীয় ধাপ"), cls: "bg-amber-100 text-amber-800" },
    planned: { label: t("Coming soon", "শীঘ্রই আসছে"), cls: "bg-stone-200 text-stone-600" },
  };

  return (
    <div>
      <FieldLabel step={t("1", "১")} title={t("Which crop?", "কোন ফসল?")} />

      <div className="mb-3 rounded-xl bg-stone-50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-stone-600">
          <CalendarDays className="h-4 w-4 text-brand-600" />
          {t("Season", "মৌসুম")}
          <select
            value={choice}
            onChange={(e) => setChoice(e.target.value as SeasonChoice)}
            className="ml-auto min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
          >
            <option value="auto">
              {detectedInfo
                ? t(`This season: ${detectedInfo.nameEn}`, `এই মৌসুম: ${detectedInfo.nameBn}`)
                : t("This season (finding…)", "এই মৌসুম (খোঁজা হচ্ছে…)")}
            </option>
            {SEASONS.map((s) => (
              <option key={s.id} value={s.id}>
                {sName(s)}, {sRange(s)}
              </option>
            ))}
            <option value="all">{t("All crops, any season", "সব ফসল, যেকোনো মৌসুম")}</option>
          </select>
        </label>
        <p className="mt-1.5 text-xs text-stone-500">
          {choice === "auto" && detectedInfo
            ? t(
                `Found from today’s date: ${detectedInfo.nameEn}, ${detectedInfo.range}. Change it to plan ahead.`,
                `আজকের তারিখ দেখে পাওয়া: ${detectedInfo.nameBn}, ${detectedInfo.rangeBn}। আগে থেকে পরিকল্পনা করতে বদলান।`
              )
            : seasonInfo
              ? t(
                  `Showing crops harvested in ${seasonInfo.nameEn}, ${seasonInfo.range}.`,
                  `${seasonInfo.nameBn}, ${seasonInfo.rangeBn}-এ যে ফসল ওঠে তা দেখানো হচ্ছে।`
                )
              : t("Showing every crop in the list.", "তালিকার সব ফসল দেখানো হচ্ছে।")}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {CROPS.map((crop) => {
          const active = selectedCrop === crop.id;
          const outOfSeason = season !== "all" && !inSeasonIds.has(crop.id);
          return (
            <button
              key={crop.id}
              type="button"
              onClick={() => onSelectCrop(crop.id)}
              aria-pressed={active}
              className={`rounded-xl border px-2 py-3 text-center transition ${
                active
                  ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600"
                  : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <CropIcon crop={crop.id} className="mx-auto h-8 w-8" />
              <div className="mt-1.5 text-sm font-semibold text-stone-900">
                {t(crop.nameEn, crop.nameBn)}
              </div>
              <div className="text-xs text-stone-500">{t(crop.nameBn, crop.nameEn)}</div>
              <div
                className={`mt-1 text-[11px] font-medium ${
                  outOfSeason ? "text-amber-700" : "text-brand-700"
                }`}
              >
                {outOfSeason ? t("Out of season", "মৌসুম নয়") : t("In season", "মৌসুমে আছে")}
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-stone-500">
        {t(
          "Quality check works for these three crops now. Crops from storage can be checked any time.",
          "এখন এই তিনটি ফসলের মান যাচাই করা যায়। গুদামে রাখা ফসল যেকোনো সময় যাচাই করা যায়।"
        )}
      </p>

      {comingSoon.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-stone-700">
            {season === "all"
              ? t("More crops on the way (not checkable yet)", "আরও ফসল আসছে (এখনো যাচাই করা যায় না)")
              : t(
                  "Also harvested this season (not checkable yet)",
                  "এই মৌসুমে আরও যে ফসল ওঠে (এখনো যাচাই করা যায় না)"
                )}
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {comingSoon.map((c) => {
              const badge = badges[c.status as "next" | "planned"];
              const note = bn ? c.noteBn : c.note;
              return (
                <li
                  key={c.id}
                  title={`${formatMonths(c.months, bn)}${note ? ` · ${note}` : ""}`}
                  className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white py-1 pl-1.5 pr-2 text-xs text-stone-700"
                >
                  <CropIcon crop={c.id} color={c.color} className="h-4 w-4" />
                  <span className="font-medium">{t(c.nameEn, c.nameBn)}</span>
                  <span className="text-stone-400">{t(c.nameBn, c.nameEn)}</span>
                  <span className={`rounded-full px-1.5 py-px text-[10px] font-semibold ${badge.cls}`}>
                    {badge.label}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[11px] text-stone-400">
            {t(
              `${CROP_CATALOG.length} crops in the list. Harvest months are approximate.`,
              `তালিকায় ${num(CROP_CATALOG.length)}টি ফসল। ফসল তোলার মাস আনুমানিক।`
            )}
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------- Farmer gain and SMS */

function FarmerOutcome({
  routes,
  scanResult,
  weightKg,
}: {
  routes: RankedRoute[];
  scanResult: SimulatedScanResult;
  weightKg: number;
}) {
  const { t, bn, num, tk } = useT();
  const crop = CROPS.find((c) => c.id === scanResult.cropId) ?? CROPS[0];
  const best = routes.find((r) => r.fitsWindow);
  const letter = GRADE_INFO[scanResult.grade].letter;

  const gainPerKg = best ? best.netPerKg - crop.distressPricePerKg : 0;
  const gainTotal = gainPerKg * weightKg;
  const sign = gainPerKg >= 0 ? "+" : "−";
  const bnNum = (n: number) => toBnDigits(n.toLocaleString("en-IN"));

  const smsBn = best
    ? `সতেজ: ${best.name} আপনার ${bnNum(weightKg)} কেজি ${crop.nameBn} (গ্রেড ${letter}) কিনবে। দাম: ৳${bnNum(best.netPerKg)}/কেজি (পরিবহন খরচ বাদে)। মোট: ৳${bnNum(best.netProfitTk)}। ডেলিভারি নিশ্চিত হলে টাকা পাবেন।`
    : `সতেজ: আপনার ${bnNum(weightKg)} কেজি ${crop.nameBn} সময়মতো নেওয়ার মতো কোনো ক্রেতা এখন নেই। হাটের এজেন্ট আপনাকে ফোন করবেন।`;
  const smsEn = best
    ? `${best.name} will buy your ${weightKg} kg of ${cropPlural(crop.nameEn)} (grade ${letter}). Price: ৳${best.netPerKg}/kg after transport. Total: ৳${best.netProfitTk.toLocaleString("en-IN")}. You are paid once delivery is confirmed.`
    : `No buyer can take your ${weightKg} kg of ${cropPlural(crop.nameEn)} in time right now. The market agent will call you.`;

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-semibold text-stone-900">
          <TrendingUp className="h-4 w-4 text-brand-600" /> {t("What the farmer gains", "কৃষকের লাভ")}
        </h3>
        {best ? (
          <>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-stone-500">{t("Price if sold in a hurry", "তাড়াহুড়োয় বিক্রি করলে দাম")}</dt>
                <dd className="font-medium text-stone-700">
                  {tk(crop.distressPricePerKg)}/{t("kg", "কেজি")}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-stone-500">
                  {t("With Shotej (after transport)", "সতেজ দিয়ে (পরিবহন খরচ বাদে)")}
                </dt>
                <dd className="font-medium text-stone-900">
                  {tk(best.netPerKg)}/{t("kg", "কেজি")}
                </dd>
              </div>
            </dl>
            <div className="mt-4 rounded-xl bg-brand-50 px-4 py-3">
              <p className="font-display text-3xl font-semibold text-brand-800">
                {sign}
                {tk(Math.abs(gainTotal))}
              </p>
              <p className="text-xs text-brand-800">
                {t(
                  `${sign}৳${Math.abs(gainPerKg)}/kg for this ${num(weightKg)} kg crate`,
                  `এই ${num(weightKg)} কেজির ঝুড়িতে কেজিপ্রতি ${sign}${tk(Math.abs(gainPerKg))}`
                )}
              </p>
            </div>
            <p className="mt-2 text-[11px] text-stone-400">
              {t(
                "The hurry-sale price is a sample number; the pilot will measure each market's real price.",
                "তাড়াহুড়োর দামটি নমুনা; পরীক্ষামূলক কাজে প্রতিটি হাটের আসল দাম মাপা হবে।"
              )}
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm text-stone-600">
            {t(
              "No buyer can collect this crate in time. The agent calls the farmer to sell it locally.",
              "কোনো ক্রেতা সময়মতো এই ঝুড়ি নিতে পারবেন না। এজেন্ট কৃষককে ফোন করে স্থানীয়ভাবে বিক্রির ব্যবস্থা করেন।"
            )}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-semibold text-stone-900">
          <MessageSquareText className="h-4 w-4 text-brand-600" />{" "}
          {t("SMS to the farmer", "কৃষকের কাছে এসএমএস")}
        </h3>
        <p className="mt-1 text-xs text-stone-500">
          {t("Sample. Works on any basic phone.", "নমুনা। যেকোনো সাধারণ ফোনে আসে।")}
        </p>
        <div className="mt-3 rounded-2xl rounded-tl-sm bg-stone-100 px-4 py-3">
          <p lang="bn" className="text-sm leading-relaxed text-stone-900">
            {smsBn}
          </p>
        </div>
        {!bn && <p className="mt-2 text-xs italic leading-relaxed text-stone-500">{smsEn}</p>}
      </div>
    </section>
  );
}

const TIMELINE_MAX_HOURS = 144; // 6 days

function ShelfLifeResult({
  scanResult,
  isScanning,
}: {
  scanResult: SimulatedScanResult;
  isScanning: boolean;
}) {
  const { t, bn, num } = useT();
  const advice = freshnessAdvice(scanResult.windowMinHours);
  const tone = TONE_CLASSES[advice.tone];
  const grade = GRADE_INFO[scanResult.grade];
  const gradeTone = TONE_CLASSES[grade.tone];

  const zones = [
    { label: t("Factories", "কারখানা"), sub: t("Sauce, juice, bakery", "সস, জুস, বেকারি"), color: "bg-red-100" },
    { label: t("Local buyers", "স্থানীয় ক্রেতা"), sub: t("Wholesale, restaurants", "পাইকার, রেস্তোরাঁ"), color: "bg-amber-100" },
    { label: t("Supermarkets", "সুপারমার্কেট"), sub: t("Far-away shops", "দূরের দোকান"), color: "bg-brand-100" },
  ];

  const clamp = (h: number) => Math.min(h, TIMELINE_MAX_HOURS);
  const left = (clamp(scanResult.windowMinHours) / TIMELINE_MAX_HOURS) * 100;
  const width = Math.max(
    ((clamp(scanResult.windowMaxHours) - clamp(scanResult.windowMinHours)) / TIMELINE_MAX_HOURS) *
      100,
    2
  );
  const days = (h: number) => (bn ? hoursToDaysBn(h) : hoursToDays(h));

  return (
    <section
      className={`rounded-2xl border border-stone-200 bg-white shadow-sm transition-opacity ${
        isScanning ? "opacity-50" : ""
      }`}
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-5 py-4">
        <div>
          <h3 className="font-semibold text-stone-900">{t("Result for this crate", "এই ঝুড়ির ফলাফল")}</h3>
          <p className="text-xs text-stone-500">
            {t("Sample result (Round 1 demo)", "নমুনা ফলাফল (রাউন্ড ১ ডেমো)")}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${tone.pill}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
          {t(advice.label, advice.labelBn)}
        </span>
      </div>

      <div className="p-5">
        <p className="text-sm font-medium text-stone-600">
          {t("How long it will stay fresh", "কতক্ষণ তাজা থাকবে")}
        </p>
        <p className="mt-1 font-display text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          {num(scanResult.windowMinHours)}–{num(scanResult.windowMaxHours)}
          <span className="ml-2 text-2xl font-medium text-stone-500 sm:text-3xl">
            {t("hours", "ঘণ্টা")}
          </span>
        </p>
        <p className="mt-1 text-sm text-stone-600">
          {t(
            `About ${days(scanResult.windowMinHours)} to ${days(scanResult.windowMaxHours)}, based on the photos, the weather and where the crate is kept.`,
            `প্রায় ${days(scanResult.windowMinHours)} থেকে ${days(scanResult.windowMaxHours)}, ছবি, আবহাওয়া আর ঝুড়ি কোথায় রাখা আছে তা দেখে।`
          )}
        </p>

        {/* Timeline: where this window falls against the kind of buyer who can take it */}
        <div className="mt-6">
          <div className="relative h-3 overflow-hidden rounded-full">
            <div className="absolute inset-0 flex">
              {zones.map((z) => (
                <div key={z.color} className={`${z.color} flex-1`} />
              ))}
            </div>
            <div
              className="absolute inset-y-0 rounded-full bg-brand-800 transition-all duration-500"
              style={{ left: `${left}%`, width: `${width}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-stone-400">
            <span>{t("Now", "এখন")}</span>
            <span>{t("2 days", "২ দিন")}</span>
            <span>{t("4 days", "৪ দিন")}</span>
            <span>{t("6+ days", "৬+ দিন")}</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            {zones.map((z) => (
              <div key={z.color}>
                <div className="text-xs font-semibold text-stone-700">{z.label}</div>
                <div className="text-[11px] text-stone-500">{z.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">{t("Quality grade", "মানের গ্রেড")}</dt>
            <dd className="mt-1 flex items-baseline gap-2">
              <span className={`font-display text-3xl font-semibold ${gradeTone.text}`}>
                {grade.letter}
              </span>
            </dd>
            <dd className="mt-0.5 text-xs text-stone-600">{t(grade.meaning, grade.meaningBn)}</dd>
          </div>
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">
              {t("Freshness score", "তাজা থাকার নম্বর")}
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-stone-900">
              {num(scanResult.freshnessScore)}
              <span className="text-base font-normal text-stone-400">/{t("100", "১০০")}</span>
            </dd>
            <dd className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-500"
                style={{ width: `${scanResult.freshnessScore}%` }}
              />
            </dd>
          </div>
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">
              {t("How sure are we?", "আমরা কতটা নিশ্চিত?")}
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-stone-900">
              {t(scanResult.confidence, CONFIDENCE_BN[scanResult.confidence])}
            </dd>
            <dd className="mt-0.5 text-xs text-stone-600">
              {t(scanResult.photoAgreementNote, scanResult.photoAgreementNoteBn)}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function BuyerMatches({
  routes,
  scanResult,
  weightKg,
}: {
  routes: RankedRoute[];
  scanResult: SimulatedScanResult;
  weightKg: number;
}) {
  const { t, num, tk } = useT();
  const bestId = routes.find((r) => r.fitsWindow)?.id;
  const gradeLetter = GRADE_INFO[scanResult.grade].letter;
  const crop = CROPS.find((c) => c.id === scanResult.cropId) ?? CROPS[0];

  return (
    <section className="rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-200 px-5 py-4">
        <h3 className="font-semibold text-stone-900">{t("Who should buy it?", "কে কিনবে?")}</h3>
        <p className="text-sm text-stone-500">
          {t(
            `Each buyer pays a different price for each grade. Sorted by what the farmer gets for ${num(weightKg)} kg after transport. Buyers who don't buy this grade, or can't collect in time, are crossed out.`,
            `প্রত্যেক ক্রেতা গ্রেড অনুযায়ী আলাদা দাম দেন। ${num(weightKg)} কেজিতে পরিবহন খরচ বাদে কৃষক কত পাবেন সেই অনুযায়ী সাজানো। যারা এই গ্রেড কেনেন না বা সময়মতো নিতে পারবেন না, তাদের কেটে দেওয়া হয়েছে।`
          )}
        </p>
      </div>

      <ul className="divide-y divide-stone-100">
        {routes.map((route) => {
          const isBest = route.id === bestId;
          return (
            <li
              key={route.id}
              className={`px-5 py-4 ${isBest ? "bg-brand-50/70" : ""} ${
                route.fitsWindow ? "" : "bg-stone-50/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className={route.fitsWindow ? "" : "opacity-60"}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                      {t(route.tierLabel, route.tierLabelBn)}
                    </span>
                    {isBest && (
                      <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {t("Best option", "সেরা পছন্দ")}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 font-semibold text-stone-900">{route.name}</div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {route.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" />
                      {t(
                        `Needs ${route.requiredHours} h (${route.transitHours} h travel + ${route.bufferHours} h at buyer)`,
                        `লাগবে ${num(route.requiredHours)} ঘণ্টা (পৌঁছাতে ${num(route.transitHours)} + ক্রেতার কাছে ${num(route.bufferHours)} ঘণ্টা)`
                      )}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  {route.pricePerKg === null ? (
                    <>
                      <div className="font-display text-2xl font-semibold text-stone-400">—</div>
                      <div className="text-xs text-stone-500">
                        {t(`Doesn't buy grade ${gradeLetter}`, `গ্রেড ${gradeLetter} কেনেন না`)}
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className={`font-display text-2xl font-semibold ${
                          route.fitsWindow ? "text-brand-800" : "text-stone-400 line-through"
                        }`}
                      >
                        {tk(route.netProfitTk)}
                      </div>
                      <div className="text-xs text-stone-500">
                        {t(
                          `Grade ${gradeLetter} ৳${route.pricePerKg}/kg − ৳${route.transportCostPerKg} transport`,
                          `গ্রেড ${gradeLetter} ${tk(route.pricePerKg)}/কেজি − ${tk(route.transportCostPerKg)} পরিবহন`
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {route.ruledOut === "grade" && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {t(
                    `Doesn't buy grade ${gradeLetter} ${cropPlural(crop.nameEn)}.`,
                    `গ্রেড ${gradeLetter} ${crop.nameBn} কেনেন না।`
                  )}
                </p>
              )}
              {route.ruledOut === "time" && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {t(
                    `Would spoil before it's sold: needs ${route.requiredHours} h, crate has about ${scanResult.windowMinHours} h.`,
                    `বিক্রির আগেই নষ্ট হয়ে যাবে: লাগবে ${num(route.requiredHours)} ঘণ্টা, ঝুড়িতে আছে প্রায় ${num(scanResult.windowMinHours)} ঘণ্টা।`
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
