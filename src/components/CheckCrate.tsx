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
  GRADE_INFO,
  TONE_CLASSES,
  bnNumber,
  cropPlural,
  cropsForSeason,
  currentSeason,
  formatMonths,
  freshnessAdvice,
  hoursToDays,
  taka,
  type RankedRoute,
} from "@/lib/display";
import { CropIcon } from "./CropIcon";

type PhotoSlot = "top" | "mid" | "random";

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

const PHOTO_SLOTS: { key: PhotoSlot; label: string }[] = [
  { key: "top", label: "Top of crate" },
  { key: "mid", label: "Middle of crate" },
  { key: "random", label: "Random handful" },
];

function FieldLabel({ step, title, hint }: { step: number; title: string; hint?: string }) {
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

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4">
            <h3 className="font-semibold text-stone-900">Crate details</h3>
            <p className="text-sm text-stone-500">What the hub agent enters at the market.</p>
          </div>

          <div className="space-y-7 p-5">
            <CropPicker selectedCrop={selectedCrop} onSelectCrop={onSelectCrop} />

            <div>
              <FieldLabel step={2} title="Batch weight" />
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={batchWeightKg}
                  onChange={(e) => onWeightChange(Math.max(1, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2.5 pr-12 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                />
                <span className="absolute inset-y-0 right-3 flex items-center text-sm text-stone-500">
                  kg
                </span>
              </div>
            </div>

            <div>
              <FieldLabel
                step={3}
                title="How is the crate being kept?"
                hint="Heat makes produce spoil faster."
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
                          <span className="text-sm font-semibold text-stone-900">{m.label}</span>
                          <span className="text-[11px] font-medium text-stone-500">{m.effect}</span>
                        </span>
                        <span className="block text-xs text-stone-500">{m.description}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <FieldLabel
                step={4}
                title="Take 3 photos of the crate"
                hint="Photos from different layers stop good fruit being hidden on top."
              />
              <div className="grid grid-cols-3 gap-2">
                {PHOTO_SLOTS.map((slot) => {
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
                      <span className="mt-1.5 text-xs font-medium text-stone-800">
                        {slot.label}
                      </span>
                      <span className="mt-0.5 w-full truncate text-[11px] text-stone-500">
                        {value ?? "Tap to add"}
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
                <span className="text-stone-500">No crate nearby? Try a demo:</span>
                {(
                  [
                    { id: "fresh", label: "Fresh crate" },
                    { id: "aging", label: "Older crate" },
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
                  <Loader2 className="h-4 w-4 animate-spin" /> Checking the photos…
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" /> Check freshness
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

const STATUS_BADGE: Record<"next" | "planned", { label: string; cls: string }> = {
  next: { label: "Phase 2", cls: "bg-amber-100 text-amber-800" },
  planned: { label: "Coming soon", cls: "bg-stone-200 text-stone-600" },
};

function CropPicker({
  selectedCrop,
  onSelectCrop,
}: {
  selectedCrop: CropId;
  onSelectCrop: (crop: CropId) => void;
}) {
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

  return (
    <div>
      <FieldLabel step={1} title="Which crop?" />

      <div className="mb-3 rounded-xl bg-stone-50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-stone-600">
          <CalendarDays className="h-4 w-4 text-brand-600" />
          Season
          <select
            value={choice}
            onChange={(e) => setChoice(e.target.value as SeasonChoice)}
            className="ml-auto min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
          >
            <option value="auto">
              {detectedInfo ? `This season: ${detectedInfo.nameEn}` : "This season (detecting…)"}
            </option>
            {SEASONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nameEn}, {s.range}
              </option>
            ))}
            <option value="all">All crops, any season</option>
          </select>
        </label>
        <p className="mt-1.5 text-xs text-stone-500">
          {choice === "auto" && detectedInfo
            ? `Found from today’s date: ${detectedInfo.nameEn} (${detectedInfo.nameBn}), ${detectedInfo.range}. Change it if you’re planning ahead.`
            : seasonInfo
              ? `Showing crops harvested in ${seasonInfo.nameEn} (${seasonInfo.nameBn}), ${seasonInfo.range}.`
              : "Showing every crop in the catalogue."}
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
              <div className="mt-1.5 text-sm font-semibold text-stone-900">{crop.nameEn}</div>
              <div className="text-xs text-stone-500">{crop.nameBn}</div>
              <div
                className={`mt-1 text-[11px] font-medium ${
                  outOfSeason ? "text-amber-700" : "text-brand-700"
                }`}
              >
                {outOfSeason ? "Out of season" : "In season"}
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-stone-500">
        Grading works for these three crops now. Out-of-season produce from storage can still be
        checked.
      </p>

      {comingSoon.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-stone-700">
            {season === "all" ? "More crops on the way" : "Also harvested this season"} (not
            checkable yet)
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {comingSoon.map((c) => {
              const badge = STATUS_BADGE[c.status as "next" | "planned"];
              return (
                <li
                  key={c.id}
                  title={`${c.kind} · ${formatMonths(c.months)}${c.note ? ` · ${c.note}` : ""}`}
                  className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white py-1 pl-1.5 pr-2 text-xs text-stone-700"
                >
                  <CropIcon crop={c.id} color={c.color} className="h-4 w-4" />
                  <span className="font-medium">{c.nameEn}</span>
                  <span className="text-stone-400">{c.nameBn}</span>
                  <span className={`rounded-full px-1.5 py-px text-[10px] font-semibold ${badge.cls}`}>
                    {badge.label}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[11px] text-stone-400">
            {CROP_CATALOG.length} crops in the catalogue. Harvest months are approximate.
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
  const crop = CROPS.find((c) => c.id === scanResult.cropId) ?? CROPS[0];
  const best = routes.find((r) => r.fitsWindow);
  const letter = GRADE_INFO[scanResult.grade].letter;

  const gainPerKg = best ? best.netPerKg - crop.distressPricePerKg : 0;
  const gainTotal = gainPerKg * weightKg;

  const smsBn = best
    ? `ন্যায্যদাম: ${best.name} আপনার ${bnNumber(weightKg)} কেজি ${crop.nameBn} (গ্রেড ${letter}) কিনবে। দাম: ৳${bnNumber(best.netPerKg)}/কেজি (পরিবহন খরচ বাদে)। মোট: ৳${bnNumber(best.netProfitTk)}। ডেলিভারি নিশ্চিত হলে টাকা পাবেন।`
    : `ন্যায্যদাম: আপনার ${bnNumber(weightKg)} কেজি ${crop.nameBn} সময়মতো নেওয়ার মতো কোনো ক্রেতা এখন নেই। হাব এজেন্ট আপনাকে ফোন করবেন।`;
  const smsEn = best
    ? `${best.name} will buy your ${weightKg} kg of ${cropPlural(crop.nameEn)} (grade ${letter}). Price: ৳${best.netPerKg}/kg after transport. Total: ${taka(best.netProfitTk)}. You are paid once delivery is confirmed.`
    : `No buyer can take your ${weightKg} kg of ${cropPlural(crop.nameEn)} in time right now. The hub agent will call you.`;

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-semibold text-stone-900">
          <TrendingUp className="h-4 w-4 text-brand-600" /> What the farmer gains
        </h3>
        {best ? (
          <>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-stone-500">Usual forced-sale price</dt>
                <dd className="font-medium text-stone-700">{taka(crop.distressPricePerKg)}/kg</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-stone-500">With NajjoDam (after transport)</dt>
                <dd className="font-medium text-stone-900">{taka(best.netPerKg)}/kg</dd>
              </div>
            </dl>
            <div className="mt-4 rounded-xl bg-brand-50 px-4 py-3">
              <p className="font-display text-3xl font-semibold text-brand-800">
                {gainPerKg >= 0 ? "+" : "−"}
                {taka(Math.abs(gainTotal))}
              </p>
              <p className="text-xs text-brand-800">
                {gainPerKg >= 0 ? "+" : "−"}
                {taka(Math.abs(gainPerKg))}/kg for this {weightKg.toLocaleString("en-IN")} kg crate
              </p>
            </div>
            <p className="mt-2 text-[11px] text-stone-400">
              Forced-sale price is a sample figure; the pilot measures each hub&apos;s real one.
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm text-stone-600">
            No buyer can take this crate in time. The agent calls the farmer to agree a local sale.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 font-semibold text-stone-900">
          <MessageSquareText className="h-4 w-4 text-brand-600" /> SMS to the farmer
        </h3>
        <p className="mt-1 text-xs text-stone-500">Simulated. Works on any basic phone.</p>
        <div className="mt-3 rounded-2xl rounded-tl-sm bg-stone-100 px-4 py-3">
          <p lang="bn" className="text-sm leading-relaxed text-stone-900">
            {smsBn}
          </p>
        </div>
        <p className="mt-2 text-xs italic leading-relaxed text-stone-500">{smsEn}</p>
      </div>
    </section>
  );
}

const TIMELINE_MAX_HOURS = 144; // 6 days
const ZONES = [
  { from: 0, to: 48, label: "Processors", sub: "Sauce, juice, bakery", color: "bg-red-100" },
  { from: 48, to: 96, label: "Local buyers", sub: "Wholesale, restaurants", color: "bg-amber-100" },
  { from: 96, to: 144, label: "Supermarkets", sub: "Long-distance retail", color: "bg-brand-100" },
];

function ShelfLifeResult({
  scanResult,
  isScanning,
}: {
  scanResult: SimulatedScanResult;
  isScanning: boolean;
}) {
  const advice = freshnessAdvice(scanResult.windowMinHours);
  const tone = TONE_CLASSES[advice.tone];
  const grade = GRADE_INFO[scanResult.grade];
  const gradeTone = TONE_CLASSES[grade.tone];

  const clamp = (h: number) => Math.min(h, TIMELINE_MAX_HOURS);
  const left = (clamp(scanResult.windowMinHours) / TIMELINE_MAX_HOURS) * 100;
  const width = Math.max(
    ((clamp(scanResult.windowMaxHours) - clamp(scanResult.windowMinHours)) / TIMELINE_MAX_HOURS) *
      100,
    2
  );

  return (
    <section
      className={`rounded-2xl border border-stone-200 bg-white shadow-sm transition-opacity ${
        isScanning ? "opacity-50" : ""
      }`}
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-5 py-4">
        <div>
          <h3 className="font-semibold text-stone-900">Result for this crate</h3>
          <p className="text-xs text-stone-500">Simulated result for the Round 1 prototype</p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${tone.pill}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
          {advice.label}
        </span>
      </div>

      <div className="p-5">
        <p className="text-sm font-medium text-stone-600">
          Estimated time before it spoils{" "}
          <span className="text-stone-400">· কতক্ষণ তাজা থাকবে</span>
        </p>
        <p className="mt-1 font-display text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          {scanResult.windowMinHours}–{scanResult.windowMaxHours}
          <span className="ml-2 text-2xl font-medium text-stone-500 sm:text-3xl">hours</span>
        </p>
        <p className="mt-1 text-sm text-stone-600">
          About {hoursToDays(scanResult.windowMinHours)} to {hoursToDays(scanResult.windowMaxHours)},
          based on the photos, the weather forecast and how the crate is kept.
        </p>

        {/* Timeline: where this window falls against the kind of buyer who can take it */}
        <div className="mt-6">
          <div className="relative h-3 overflow-hidden rounded-full">
            <div className="absolute inset-0 flex">
              {ZONES.map((z) => (
                <div key={z.label} className={`${z.color} flex-1`} />
              ))}
            </div>
            <div
              className="absolute inset-y-0 rounded-full bg-brand-800 transition-all duration-500"
              style={{ left: `${left}%`, width: `${width}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-stone-400">
            <span>Now</span>
            <span>2 days</span>
            <span>4 days</span>
            <span>6+ days</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            {ZONES.map((z) => (
              <div key={z.label}>
                <div className="text-xs font-semibold text-stone-700">{z.label}</div>
                <div className="text-[11px] text-stone-500">{z.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">Quality grade</dt>
            <dd className="mt-1 flex items-baseline gap-2">
              <span className={`font-display text-3xl font-semibold ${gradeTone.text}`}>
                {grade.letter}
              </span>
            </dd>
            <dd className="mt-0.5 text-xs text-stone-600">{grade.meaning}</dd>
          </div>
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">Freshness score</dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-stone-900">
              {scanResult.freshnessScore}
              <span className="text-base font-normal text-stone-400">/100</span>
            </dd>
            <dd className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-500"
                style={{ width: `${scanResult.freshnessScore}%` }}
              />
            </dd>
          </div>
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-xs font-medium text-stone-500">How sure are we?</dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-stone-900">
              {scanResult.confidence}
            </dd>
            <dd className="mt-0.5 text-xs text-stone-600">{scanResult.photoAgreementNote}</dd>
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
  const bestId = routes.find((r) => r.fitsWindow)?.id;
  const gradeLetter = GRADE_INFO[scanResult.grade].letter;
  const cropName = CROPS.find((c) => c.id === scanResult.cropId)?.nameEn ?? "";

  return (
    <section className="rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-200 px-5 py-4">
        <h3 className="font-semibold text-stone-900">Who should buy it?</h3>
        <p className="text-sm text-stone-500">
          Each buyer pays by grade. Ranked by value after transport for{" "}
          {weightKg.toLocaleString("en-IN")} kg; buyers who don&apos;t take this grade or can&apos;t
          receive it in time are ruled out.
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
                      {route.tierLabel}
                    </span>
                    {isBest && (
                      <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[11px] font-semibold text-white">
                        Best option
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 font-semibold text-stone-900">{route.name}</div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {route.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" /> Needs {route.requiredHours} h (delivery{" "}
                      {route.transitHours} h + buyer handling {route.bufferHours} h)
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  {route.pricePerKg === null ? (
                    <>
                      <div className="font-display text-2xl font-semibold text-stone-400">—</div>
                      <div className="text-xs text-stone-500">No price for grade {gradeLetter}</div>
                    </>
                  ) : (
                    <>
                      <div
                        className={`font-display text-2xl font-semibold ${
                          route.fitsWindow ? "text-brand-800" : "text-stone-400 line-through"
                        }`}
                      >
                        {taka(route.netProfitTk)}
                      </div>
                      <div className="text-xs text-stone-500">
                        Grade {gradeLetter} {taka(route.pricePerKg)}/kg −{" "}
                        {taka(route.transportCostPerKg)} transport
                      </div>
                    </>
                  )}
                </div>
              </div>

              {route.ruledOut === "grade" && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Doesn&apos;t buy grade {gradeLetter} {cropPlural(cropName)}.
                </p>
              )}
              {route.ruledOut === "time" && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Would spoil before it&apos;s sold: needs {route.requiredHours} h, crate has about{" "}
                  {scanResult.windowMinHours} h.
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
