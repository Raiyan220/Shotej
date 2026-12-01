"use client";

import React, { useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Camera,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
  AlertTriangle,
} from "lucide-react";
import {
  BuyerBid,
  CROPS,
  CropId,
  HANDLING_MODES,
  HandlingMode,
  INITIAL_BUYER_BIDS,
  INITIAL_VERIFIED_LEDGER,
  MOCKUP_BADGE_TEXT,
  SDG_IMPACT_METRICS,
  SimulatedScanResult,
  VerifiedLedgerEntry,
  getSimulatedScan,
} from "@/data/mockData";

type TabId = "scan" | "bids" | "passport" | "sdg";

export default function NajjodamPrototype() {
  const [activeTab, setActiveTab] = useState<TabId>("scan");

  // Tab 1 state
  const [selectedCrop, setSelectedCrop] = useState<CropId>("tomato");
  const [batchWeightKg, setBatchWeightKg] = useState<number>(350);
  const [handlingMode, setHandlingMode] = useState<HandlingMode>("open_truck");
  const [samplePreset, setSamplePreset] = useState<"fresh" | "aging">("aging");
  const [photos, setPhotos] = useState<{
    top: string | null;
    mid: string | null;
    random: string | null;
  }>({
    top: "Sample loaded",
    mid: "Sample loaded",
    random: "Sample loaded",
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<SimulatedScanResult>(() =>
    getSimulatedScan("aging", "tomato", "open_truck")
  );

  // Tab 2 state (live editable bids)
  const [buyerBids, setBuyerBids] = useState<BuyerBid[]>(INITIAL_BUYER_BIDS);

  // Tab 3 state (Verified Harvest Ledger)
  const [ledger, setLedger] = useState<VerifiedLedgerEntry[]>(
    INITIAL_VERIFIED_LEDGER
  );
  const [batchSeq, setBatchSeq] = useState(42);
  const batchId = `NJ-BOG-2026-${String(batchSeq).padStart(3, "0")}`;
  const [justVerified, setJustVerified] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const currentCrop = useMemo(
    () => CROPS.find((c) => c.id === selectedCrop) ?? CROPS[0],
    [selectedCrop]
  );

  // Ranked 3-tier buyer routing for the active crop & scan result
  const rankedRoutes = useMemo(() => {
    return buyerBids
      .filter((b) => b.cropId === selectedCrop)
      .map((bid) => {
        const netPerKg = bid.bidPricePerKg - bid.transportCostPerKg;
        const netProfitTk = netPerKg * batchWeightKg;
        const requiredHours = bid.transitHours + bid.bufferHours;
        const fitsWindow = requiredHours <= scanResult.windowMinHours;
        return {
          ...bid,
          netPerKg,
          netProfitTk,
          requiredHours,
          fitsWindow,
        };
      })
      .sort((a, b) => {
        if (a.fitsWindow !== b.fitsWindow) return a.fitsWindow ? -1 : 1;
        return b.netProfitTk - a.netProfitTk;
      });
  }, [buyerBids, selectedCrop, batchWeightKg, scanResult.windowMinHours]);

  const topBuyer = rankedRoutes.find((r) => r.fitsWindow) ?? rankedRoutes[0];

  // SDG cards start from the seeded totals and grow with deliveries verified in this session
  const sessionEntries = ledger.slice(0, ledger.length - INITIAL_VERIFIED_LEDGER.length);
  const sdgDivertedKg =
    SDG_IMPACT_METRICS.sdg123DivertedKg +
    sessionEntries
      .filter((e) => e.windowMinHours < 48)
      .reduce((sum, e) => sum + e.weightKg, 0);
  const sdgBatchesVerified =
    SDG_IMPACT_METRICS.totalBatchesVerified + sessionEntries.length;

  const handleLoadSample = (preset: "fresh" | "aging") => {
    setSamplePreset(preset);
    setPhotos({
      top: `${preset}-top.jpg`,
      mid: `${preset}-mid.jpg`,
      random: `${preset}-rand.jpg`,
    });
    setScanResult(getSimulatedScan(preset, selectedCrop, handlingMode));
  };

  const handlePhotoUpload = (
    slot: "top" | "mid" | "random",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotos((prev) => ({ ...prev, [slot]: file.name }));
    }
  };

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScanResult(getSimulatedScan(samplePreset, selectedCrop, handlingMode));
      setIsScanning(false);
      // On phones the result sits below the button, so bring it into view
      if (window.matchMedia("(max-width: 1023px)").matches) {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 1000);
  };

  const handleBidChange = (id: string, newPrice: number) => {
    setBuyerBids((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, bidPricePerKg: Math.max(0, newPrice) } : b
      )
    );
  };

  const handleVerifyDelivery = () => {
    const newEntry: VerifiedLedgerEntry = {
      batchId,
      hubLocation: "Bogura Hub #04",
      cropName: `${currentCrop.nameEn} (${currentCrop.nameBn})`,
      grade: scanResult.grade,
      weightKg: batchWeightKg,
      shelfLifeWindow: `${scanResult.windowMinHours}–${scanResult.windowMaxHours} hours`,
      windowMinHours: scanResult.windowMinHours,
      buyerName: topBuyer ? topBuyer.name : "Local Salvage Buyer",
      netProfitTk: topBuyer ? topBuyer.netProfitTk : 0,
      verifiedAt: "Just now (Simulated)",
    };
    setLedger((prev) => [newEntry, ...prev]);
    // Each verified delivery closes its batch; the next passport gets a new ID
    setBatchSeq((n) => n + 1);
    setJustVerified(true);
    setTimeout(() => setJustVerified(false), 3000);
  };

  const gradeBadgeStyle =
    scanResult.grade === "Grade A"
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : scanResult.grade === "Grade B"
      ? "bg-amber-100 text-amber-800 border-amber-300"
      : "bg-red-100 text-red-800 border-red-300";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="bg-emerald-900 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-emerald-300" />
              <h1 className="text-xl font-bold tracking-tight">
                NajjoDam <span className="font-normal text-emerald-200">(ন্যায্যদাম)</span>
              </h1>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Every crate has a clock (তাজা ঘড়ি) — Sensor-Free Perishability & Salvage Router
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-400/20 text-amber-200 border border-amber-400/40 self-start sm:self-auto">
            <Sparkles className="w-3.5 h-3.5" />
            {MOCKUP_BADGE_TEXT}
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="max-w-5xl mx-auto px-4 flex overflow-x-auto gap-1 border-t border-emerald-800">
          {[
            { id: "scan", label: "Agent Scan (তাজা ঘড়ি)" },
            { id: "bids", label: "Buyer Bid Simulator" },
            { id: "passport", label: "QR Passport" },
            { id: "sdg", label: "SDG & Hub Impact" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabId)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-amber-400 text-white bg-emerald-800/50"
                  : "border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        {/* TAB 1: AGENT SCAN & SHELF-LIFE CLOCK */}
        {activeTab === "scan" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Inputs */}
            <div className="lg:col-span-5 space-y-5">
              <section className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
                <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">
                  1. Crate & Handling Details
                </h2>

                {/* Crop Selector */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-2">
                    Select Active Launch Crop
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {CROPS.map((crop) => (
                      <button
                        key={crop.id}
                        onClick={() => {
                          setSelectedCrop(crop.id);
                          setScanResult(
                            getSimulatedScan(samplePreset, crop.id, handlingMode)
                          );
                        }}
                        className={`p-2.5 rounded-lg border text-center transition-all ${
                          selectedCrop === crop.id
                            ? "border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600"
                            : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="text-xl">{crop.emoji}</div>
                        <div className="text-xs font-semibold mt-1">
                          {crop.nameEn}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {crop.nameBn}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                    <span>🥭 Mango (আম)</span>
                    <span className="text-[11px] font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      Phase 2 Summer Expansion
                    </span>
                  </div>
                </div>

                {/* Weight & Handling */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Batch Weight (kg)
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={5000}
                      value={batchWeightKg}
                      onChange={(e) =>
                        setBatchWeightKg(Math.max(1, Number(e.target.value) || 0))
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Handling Mode
                    </label>
                    <select
                      value={handlingMode}
                      onChange={(e) => {
                        const mode = e.target.value as HandlingMode;
                        setHandlingMode(mode);
                        setScanResult(
                          getSimulatedScan(samplePreset, selectedCrop, mode)
                        );
                      }}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {HANDLING_MODES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label} ({m.tempNote})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              {/* 3-Point Photo Upload */}
              <section className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">
                    2. 3-Point Live Crate Scan
                  </h2>
                  <span className="text-[11px] text-slate-500">Stops top-layer fraud</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "top", label: "Top Layer" },
                      { key: "mid", label: "Mid-Crate" },
                      { key: "random", label: "Random" },
                    ] as const
                  ).map((slot) => (
                    <label
                      key={slot.key}
                      className="cursor-pointer border border-dashed border-slate-300 rounded-lg p-2.5 text-center hover:border-emerald-500 hover:bg-emerald-50/40 transition-colors"
                    >
                      <Camera className="w-5 h-5 mx-auto text-emerald-700" />
                      <div className="text-xs font-medium text-slate-700 mt-1">
                        {slot.label}
                      </div>
                      <div className="text-[10px] text-emerald-700 truncate mt-0.5">
                        {photos[slot.key] ?? "Tap to upload"}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(slot.key, e)}
                      />
                    </label>
                  ))}
                </div>

                {/* Quick Judge Demo Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleLoadSample("fresh")}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                      samplePreset === "fresh"
                        ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Load Fresh Batch Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadSample("aging")}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                      samplePreset === "aging"
                        ? "bg-amber-50 border-amber-500 text-amber-800"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Load Aging &lt;48h Sample
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleRunScan}
                  disabled={isScanning}
                  className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-70 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  {isScanning
                    ? "Running Simulated Edge AI..."
                    : "Run Simulated Shelf-Life Scan"}
                </button>
              </section>
            </div>

            {/* Right Column: Clock & Routing */}
            <div ref={resultRef} className="lg:col-span-7 space-y-5 scroll-mt-4">
              {/* Shelf-Life Clock Card */}
              <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-700" />
                    <h2 className="text-base font-bold text-slate-900">
                      Shelf-Life Clock (তাজা ঘড়ি)
                    </h2>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${gradeBadgeStyle}`}
                  >
                    {scanResult.grade}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-medium">
                      Estimated Window
                    </div>
                    <div className="text-3xl font-extrabold text-slate-900 mt-1">
                      {scanResult.windowMinHours}–{scanResult.windowMaxHours}h
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Confidence:{" "}
                      <span className="font-semibold text-emerald-800">
                        {scanResult.confidence}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 uppercase font-medium">
                      Freshness Score
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-700 mt-1">
                      {scanResult.freshnessScore}
                      <span className="text-base font-normal text-slate-400">
                        /100
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {scanResult.photoAgreementNote}
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <div>
                      Crop:{" "}
                      <span className="font-semibold text-slate-800">
                        {currentCrop.emoji} {currentCrop.nameEn}
                      </span>
                    </div>
                    <div>
                      Batch:{" "}
                      <span className="font-semibold text-slate-800">
                        {batchWeightKg} kg
                      </span>
                    </div>
                    <div>
                      Mode:{" "}
                      <span className="font-semibold text-slate-800">
                        {HANDLING_MODES.find((m) => m.id === handlingMode)?.label}
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Ranked 3-Tier Buyer Routing Cards */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">
                    Net-Profit B2B Salvage Routing
                  </h3>
                  <span className="text-xs text-slate-500">
                    Demo Market Feed (Edit bids in Tab 2)
                  </span>
                </div>

                {rankedRoutes.map((route, idx) => {
                  const isWinner = idx === 0 && route.fitsWindow;
                  return (
                    <div
                      key={route.id}
                      className={`rounded-xl border p-4 transition-all ${
                        isWinner
                          ? "bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500"
                          : route.fitsWindow
                          ? "bg-white border-slate-200"
                          : "bg-slate-100/80 border-slate-200 opacity-75"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {route.name}
                            </span>
                            {isWinner && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-700 text-white">
                                #1 Recommended Route
                              </span>
                            )}
                            {!route.fitsWindow && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-700">
                                <AlertTriangle className="w-3 h-3" />
                                Exceeds Shelf-Life
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {route.tierLabel} • {route.location}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-lg font-extrabold text-emerald-800">
                            ৳{route.netProfitTk.toLocaleString()}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Net Profit (৳{route.netPerKg}/kg)
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap gap-4 text-xs text-slate-600">
                        <span>Bid: ৳{route.bidPricePerKg}/kg</span>
                        <span>Transport: -৳{route.transportCostPerKg}/kg</span>
                        <span className="inline-flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" />
                          Transit + Buffer: {route.requiredHours}h (vs.{" "}
                          {scanResult.windowMinHours}h min)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: BUYER BID SIMULATOR */}
        {activeTab === "bids" && (
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Buyer Bid Simulator (Demo Market Feed)
                </h2>
                <p className="text-xs text-slate-500">
                  Edit any buyer&apos;s Tk/kg bid price below—Tab 1&apos;s Net-Profit
                  ranking recalculates live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBuyerBids(INITIAL_BUYER_BIDS)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Reset Demo Bids
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-2.5 pr-4">Crop</th>
                    <th className="py-2.5 pr-4">Buyer & Tier</th>
                    <th className="py-2.5 pr-4">Transport</th>
                    <th className="py-2.5 pr-4">Transit + Buffer</th>
                    <th className="py-2.5">Bid Price (৳/kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {buyerBids.map((bid) => (
                    <tr key={bid.id} className="hover:bg-slate-50">
                      <td className="py-3 pr-4 font-medium capitalize">
                        {bid.cropId}
                      </td>
                      <td className="py-3 pr-4">
                        <div className="font-medium text-slate-900">{bid.name}</div>
                        <div className="text-xs text-slate-500">{bid.location}</div>
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        ৳{bid.transportCostPerKg}/kg
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {bid.transitHours + bid.bufferHours}h
                      </td>
                      <td className="py-3">
                        <input
                          type="number"
                          min={0}
                          value={bid.bidPricePerKg}
                          onChange={(e) =>
                            handleBidChange(bid.id, Number(e.target.value) || 0)
                          }
                          className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-semibold text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: QR QUALITY PASSPORT */}
        {activeTab === "passport" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-4">
                <QrCode className="w-3.5 h-3.5" />
                Privacy-Safe QR Quality Passport
              </div>

              <div className="p-4 bg-white border-2 border-emerald-700 rounded-xl shadow-sm">
                {/* Round 1 has no /passport pages, so the QR holds the passport
                    as plain text: any phone camera shows it without a broken link. */}
                <QRCodeSVG
                  value={[
                    "NajjoDam QR Quality Passport (Round 1 mockup)",
                    `Batch: ${batchId}`,
                    "Hub: Bogura Hub #04",
                    `Crop: ${currentCrop.nameEn}`,
                    `Grade: ${scanResult.grade}`,
                    `Shelf-life: ${scanResult.windowMinHours}-${scanResult.windowMaxHours} h (${scanResult.confidence} confidence)`,
                  ].join("\n")}
                  size={160}
                />
              </div>

              <div className="mt-4 w-full text-left space-y-2 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-500">Batch ID:</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {batchId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Coarse Location:</span>
                  <span className="font-semibold text-slate-900 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-700" />
                    Bogura Hub #04 (No PII / GPS)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Crop & Grade:</span>
                  <span className="font-semibold text-slate-900">
                    {currentCrop.nameEn} ({currentCrop.nameBn}) • {scanResult.grade}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Shelf-Life Window:</span>
                  <span className="font-semibold text-emerald-800">
                    {scanResult.windowMinHours}–{scanResult.windowMaxHours} hours
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleVerifyDelivery}
                className="mt-4 w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
              >
                Simulate Buyer Delivery Verification
              </button>

              {justVerified && (
                <div className="mt-2 text-xs text-emerald-700 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Delivery verified &amp; logged to Verified Harvest Ledger!
                </div>
              )}
            </div>

            <div className="md:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Verified Harvest Ledger (Read-Only)
                </h2>
                <span className="text-xs text-slate-500">
                  Phase 2 Credit Underwriting (SDG 8.10)
                </span>
              </div>

              <div className="space-y-2.5">
                {ledger.map((entry, i) => (
                  <div
                    key={`${entry.batchId}-${i}`}
                    className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {entry.batchId} — {entry.cropName}
                      </div>
                      <div className="text-xs text-slate-600">
                        {entry.hubLocation} • {entry.weightKg} kg • {entry.grade} •{" "}
                        {entry.shelfLifeWindow}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Buyer: {entry.buyerName} • {entry.verifiedAt}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-800">
                        ৳{entry.netProfitTk.toLocaleString()}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SDG & HUB IMPACT */}
        {activeTab === "sdg" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                  UN SDG Target 12.3 (Primary)
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Post-Harvest Loss Reduction
                </h3>
                <div className="text-3xl font-extrabold text-emerald-700 mt-3">
                  {sdgDivertedKg.toLocaleString()} kg
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  &lt;48h produce routed to salvage buyers vs.{" "}
                  {SDG_IMPACT_METRICS.sdg123BaselineSpoilagePct}% hub baseline
                  spoilage rate, across {sdgBatchesVerified} QR-verified batches
                  (simulated).
                </p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="text-xs font-semibold text-amber-700 uppercase tracking-wider">
                  UN SDG Target 2.3 (Secondary)
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Net Farmer Income Uplift
                </h3>
                <div className="text-3xl font-extrabold text-amber-600 mt-3">
                  +৳{SDG_IMPACT_METRICS.sdg23AvgUpliftTkPerKg}/kg
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  Net Tk/kg uplift = (Routed payout − transport − fees) minus
                  realistic ৳{SDG_IMPACT_METRICS.sdg23DistressBaselineTkPerKg}/kg
                  local distress-sale counterfactual.
                </p>
              </div>
            </div>

            <div className="bg-emerald-900 text-white rounded-xl p-5 flex items-start gap-3">
              <TrendingUp className="w-6 h-6 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">
                  Phase 2 Roadmap: UN SDG Target 8.10 (Verified Harvest Ledger)
                </h4>
                <p className="text-xs text-emerald-100 mt-1">
                  Every QR-verified delivery builds a read-only transaction history
                  for rural farmers—enabling future bank underwriting without
                  Day-1 lending risk.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
