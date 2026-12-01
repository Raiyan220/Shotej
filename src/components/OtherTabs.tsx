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
import { GRADE_INFO, taka } from "@/lib/display";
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
  const grades: GradeLetter[] = ["A", "B", "C"];
  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 px-5 py-4">
        <div>
          <h3 className="font-semibold text-stone-900">Today&apos;s buyer prices</h3>
          <p className="text-sm text-stone-500">
            Sample prices from buyers in and around Dhaka. Each buyer sets a price per kg for each
            grade; leave a box empty if they don&apos;t buy that grade. Change any price and the
            &ldquo;Check a crate&rdquo; recommendation updates straight away.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset prices
        </button>
      </div>

      {CROPS.map((crop) => (
        <div key={crop.id} className="border-b border-stone-100 last:border-0">
          <div className="flex items-center gap-2 bg-stone-50 px-5 py-2.5">
            <CropIcon crop={crop.id} className="h-5 w-5" />
            <span className="text-sm font-semibold text-stone-800">
              {crop.nameEn} <span className="font-normal text-stone-500">{crop.nameBn}</span>
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="text-xs text-stone-500">
                  <th className="px-5 py-2 font-medium">Buyer</th>
                  <th className="px-3 py-2 font-medium">Type</th>
                  <th className="px-3 py-2 font-medium">Time needed</th>
                  <th className="px-3 py-2 font-medium">Transport</th>
                  {grades.map((g) => (
                    <th key={g} className="px-2 py-2 text-right font-medium">
                      Grade {g}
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
                      <td className="px-3 py-3 text-stone-600">{bid.tierLabel}</td>
                      <td className="px-3 py-3 text-stone-600">
                        {bid.transitHours + bid.bufferHours} h
                      </td>
                      <td className="px-3 py-3 text-stone-600">
                        {taka(bid.transportCostPerKg)}/kg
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
                              aria-label={`Grade ${g} price per kg from ${bid.name}`}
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
  const grade = GRADE_INFO[scanResult.grade];
  const rows: [string, string][] = [
    ["Batch ID", batchId],
    ["Crop", `${crop.nameEn} (${crop.nameBn})`],
    ["Quality grade", `${grade.letter}: ${grade.meaning}`],
    ["Stays fresh for", `${scanResult.windowMinHours}–${scanResult.windowMaxHours} hours`],
    ["Collection hub", "Bogura Hub #04"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="bg-brand-800 px-5 py-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-200">
              NajjoDam
            </p>
            <h3 className="font-display text-xl font-semibold">Quality certificate</h3>
            <p className="text-xs text-brand-200">Travels with the crate. The buyer scans it on delivery.</p>
          </div>

          <div className="p-5">
            <div className="flex items-start gap-5">
              <div className="rounded-xl border border-stone-200 p-2.5">
                {/* Round 1 has no live certificate pages, so the QR holds the details as plain text */}
                <QRCodeSVG
                  value={[
                    "NajjoDam Quality Certificate (Round 1 mockup)",
                    `Batch: ${batchId}`,
                    "Hub: Bogura Hub #04",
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
              Shows the hub area only. No farmer name, phone number or exact location.
            </p>

            <button
              type="button"
              onClick={onVerify}
              className="mt-5 w-full rounded-xl bg-brand-700 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-800"
            >
              Buyer confirms delivery (simulated)
            </button>
            {justVerified && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-brand-700">
                <CheckCircle2 className="h-4 w-4" /> Delivery confirmed and added to the sales record.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4">
            <h3 className="font-semibold text-stone-900">Confirmed sales record</h3>
            <p className="text-sm text-stone-500">
              Every confirmed delivery is saved and can&apos;t be edited. In Phase 2 farmers can
              show this history to a bank when applying for credit.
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
                    {entry.weightKg} kg · Grade {GRADE_INFO[entry.grade].letter} · Sold to{" "}
                    {entry.buyerName} · {entry.verifiedAt}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg font-semibold text-brand-800">
                    {taka(entry.netProfitTk)}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-700">
                    <ShieldCheck className="h-3.5 w-3.5" /> Confirmed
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
  const cards = [
    {
      goal: "UN SDG 12.3",
      title: "Food saved from spoilage",
      value: `${divertedKg.toLocaleString("en-IN")} kg`,
      body: `Produce with under 2 days left that went to processors instead of rotting, measured against the hub's usual ${SDG_IMPACT_METRICS.sdg123BaselineSpoilagePct}% loss.`,
    },
    {
      goal: "UN SDG 2.3",
      title: "Extra income for farmers",
      value: `+${taka(SDG_IMPACT_METRICS.sdg23AvgUpliftTkPerKg)}/kg`,
      body: `Compared with the ${taka(SDG_IMPACT_METRICS.sdg23DistressBaselineTkPerKg)}/kg a farmer usually gets when forced to sell before produce spoils, after transport and fees.`,
    },
    {
      goal: "UN SDG 8.10 · Phase 2",
      title: "Sales history for credit",
      value: `${batchesVerified} batches`,
      body: "Confirmed deliveries build a record that farmers can later show a bank, so they can borrow without collateral.",
    },
  ];

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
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
        All figures are simulated for the Round 1 prototype. They grow as you confirm deliveries on
        the Certificate tab.
      </p>
    </div>
  );
}
