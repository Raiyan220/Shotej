"use client";

import { useMemo, useRef, useState } from "react";
import { BadgeCheck, BarChart3, ScanSearch, Store, Truck } from "lucide-react";
import { PoolingTab } from "@/components/PoolingTab";
import { LanguageProvider, useT } from "@/lib/i18n";
import { SAMPLE_PHOTO } from "@/components/CheckCrate";
import {
  CROPS,
  INITIAL_BUYER_BIDS,
  INITIAL_VERIFIED_LEDGER,
  SDG_IMPACT_METRICS,
  getSimulatedScan,
  type BuyerBid,
  type CropId,
  type HandlingMode,
  type SimulatedScanResult,
  type VerifiedLedgerEntry,
} from "@/data/mockData";
import { rankBuyers } from "@/lib/display";
import { CheckCrate } from "@/components/CheckCrate";
import { BuyerPrices, Certificate, Impact } from "@/components/OtherTabs";
import { Hero, HowItWorks, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { MarketSection, TechnologySection } from "@/components/MarketAndTech";
import { AtAGlance } from "@/components/AtAGlance";
import {
  BusinessModel,
  ImpactSection,
  ProblemSection,
  Roadmap,
  WhoItHelps,
  WhyDifferent,
} from "@/components/StorySections";

type TabId = "scan" | "pool" | "bids" | "passport" | "sdg";

const TABS: { id: TabId; label: string; labelBn: string; icon: typeof ScanSearch }[] = [
  { id: "scan", label: "Check a crate", labelBn: "ঝুড়ি যাচাই", icon: ScanSearch },
  { id: "pool", label: "Shared trucks", labelBn: "শেয়ারের ট্রাক", icon: Truck },
  { id: "bids", label: "Buyer prices", labelBn: "ক্রেতার দাম", icon: Store },
  { id: "passport", label: "Certificate", labelBn: "সনদ", icon: BadgeCheck },
  { id: "sdg", label: "Impact", labelBn: "প্রভাব", icon: BarChart3 },
];

type PhotoSlot = "top" | "mid" | "random";

export default function Page() {
  return (
    <LanguageProvider>
      <ShotejPrototype />
    </LanguageProvider>
  );
}

function ShotejPrototype() {
  const { t } = useT();
  const [activeTab, setActiveTab] = useState<TabId>("scan");

  // Check a crate
  const [selectedCrop, setSelectedCrop] = useState<CropId>("tomato");
  const [batchWeightKg, setBatchWeightKg] = useState(350);
  const [handlingMode, setHandlingMode] = useState<HandlingMode>("open_truck");
  const [samplePreset, setSamplePreset] = useState<"fresh" | "aging">("aging");
  const [photos, setPhotos] = useState<Record<PhotoSlot, string | null>>({
    top: SAMPLE_PHOTO,
    mid: SAMPLE_PHOTO,
    random: SAMPLE_PHOTO,
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<SimulatedScanResult>(() =>
    getSimulatedScan("aging", "tomato", "open_truck")
  );
  const resultRef = useRef<HTMLDivElement>(null);

  // Buyer prices (editable)
  const [buyerBids, setBuyerBids] = useState<BuyerBid[]>(INITIAL_BUYER_BIDS);

  // Certificate and sales record
  const [ledger, setLedger] = useState<VerifiedLedgerEntry[]>(INITIAL_VERIFIED_LEDGER);
  const [batchSeq, setBatchSeq] = useState(42);
  const batchId = `SJ-BOG-2026-${String(batchSeq).padStart(3, "0")}`;
  const [justVerified, setJustVerified] = useState(false);

  const currentCrop = CROPS.find((c) => c.id === selectedCrop) ?? CROPS[0];

  const rankedRoutes = useMemo(
    () =>
      rankBuyers(
        buyerBids,
        selectedCrop,
        scanResult.grade,
        batchWeightKg,
        scanResult.windowMinHours
      ),
    [buyerBids, selectedCrop, scanResult.grade, batchWeightKg, scanResult.windowMinHours]
  );
  const topBuyer = rankedRoutes.find((r) => r.fitsWindow) ?? rankedRoutes[0];

  // Impact cards start from the seeded totals and grow with deliveries confirmed this session
  const sessionEntries = ledger.slice(0, ledger.length - INITIAL_VERIFIED_LEDGER.length);
  const divertedKg =
    SDG_IMPACT_METRICS.sdg123DivertedKg +
    sessionEntries.filter((e) => e.windowMinHours < 48).reduce((sum, e) => sum + e.weightKg, 0);
  const batchesVerified = SDG_IMPACT_METRICS.totalBatchesVerified + sessionEntries.length;

  const rescan = (preset: "fresh" | "aging", crop: CropId, mode: HandlingMode) =>
    setScanResult(getSimulatedScan(preset, crop, mode));

  const handleLoadSample = (preset: "fresh" | "aging") => {
    setSamplePreset(preset);
    setPhotos({
      top: `${preset}-top.jpg`,
      mid: `${preset}-middle.jpg`,
      random: `${preset}-handful.jpg`,
    });
    rescan(preset, selectedCrop, handlingMode);
  };

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      rescan(samplePreset, selectedCrop, handlingMode);
      setIsScanning(false);
      // On phones the result sits below the button, so bring it into view
      if (window.matchMedia("(max-width: 1023px)").matches) {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 1000);
  };

  const handleVerifyDelivery = () => {
    setLedger((prev) => [
      {
        batchId,
        hubLocation: "Bogura Hub #04",
        cropName: `${currentCrop.nameEn} (${currentCrop.nameBn})`,
        grade: scanResult.grade,
        weightKg: batchWeightKg,
        shelfLifeWindow: `${scanResult.windowMinHours}–${scanResult.windowMaxHours} hours`,
        windowMinHours: scanResult.windowMinHours,
        buyerName: topBuyer ? topBuyer.name : "Local buyer",
        netProfitTk: topBuyer ? topBuyer.netProfitTk : 0,
        verifiedAt: "Just now (sample)",
        verifiedAtBn: "এইমাত্র (নমুনা)",
      },
      ...prev,
    ]);
    // Each confirmed delivery closes its batch; the next certificate gets a new ID
    setBatchSeq((n) => n + 1);
    setJustVerified(true);
    setTimeout(() => setJustVerified(false), 3000);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <AtAGlance />
        <ProblemSection />
        <HowItWorks />

        <section id="demo" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
                  {t("Try it yourself", "নিজে চেষ্টা করুন")}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-stone-900">
                  {t("Use it like a market agent", "হাটের এজেন্টের মতো ব্যবহার করুন")}
                </h2>
                <p className="mt-2 text-stone-600">
                  {t(
                    "Pick a crop, choose where it's kept, and check the crate. Results are sample numbers until the phone AI is built in Round 2.",
                    "ফসল বেছে নিন, কোথায় রাখা হবে ঠিক করুন, তারপর ঝুড়ি যাচাই করুন। রাউন্ড ২-এ ফোনের এআই তৈরি না হওয়া পর্যন্ত ফলাফলগুলো নমুনা সংখ্যা।"
                  )}
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label={t("Demo sections", "ডেমোর অংশ")}
              className="mt-8 flex gap-1 overflow-x-auto rounded-xl border border-stone-200 bg-white p-1 shadow-sm"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-brand-700 text-white shadow-sm"
                        : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    {t(tab.label, tab.labelBn)}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              {activeTab === "scan" && (
                <CheckCrate
                  selectedCrop={selectedCrop}
                  onSelectCrop={(crop) => {
                    setSelectedCrop(crop);
                    rescan(samplePreset, crop, handlingMode);
                  }}
                  batchWeightKg={batchWeightKg}
                  onWeightChange={setBatchWeightKg}
                  handlingMode={handlingMode}
                  onHandlingChange={(mode) => {
                    setHandlingMode(mode);
                    rescan(samplePreset, selectedCrop, mode);
                  }}
                  samplePreset={samplePreset}
                  onLoadSample={handleLoadSample}
                  photos={photos}
                  onPhotoUpload={(slot, name) => setPhotos((p) => ({ ...p, [slot]: name }))}
                  isScanning={isScanning}
                  onRunScan={handleRunScan}
                  scanResult={scanResult}
                  rankedRoutes={rankedRoutes}
                  resultRef={resultRef}
                />
              )}
              {activeTab === "pool" && (
                <PoolingTab
                  bids={buyerBids}
                  yourCrate={{
                    farmer: "You",
                    cropId: selectedCrop,
                    weightKg: batchWeightKg,
                    grade: scanResult.grade,
                    windowMinHours: scanResult.windowMinHours,
                  }}
                />
              )}
              {activeTab === "bids" && (
                <BuyerPrices
                  bids={buyerBids}
                  onBidChange={(id, grade, price) =>
                    setBuyerBids((prev) =>
                      prev.map((b) =>
                        b.id === id
                          ? { ...b, prices: { ...b.prices, [grade]: price === null ? null : Math.max(0, price) } }
                          : b
                      )
                    )
                  }
                  onReset={() => setBuyerBids(INITIAL_BUYER_BIDS)}
                />
              )}
              {activeTab === "passport" && (
                <Certificate
                  batchId={batchId}
                  crop={currentCrop}
                  scanResult={scanResult}
                  ledger={ledger}
                  onVerify={handleVerifyDelivery}
                  justVerified={justVerified}
                />
              )}
              {activeTab === "sdg" && (
                <Impact divertedKg={divertedKg} batchesVerified={batchesVerified} />
              )}
            </div>
          </div>
        </section>

        <WhoItHelps />
        <MarketSection />
        <ImpactSection />
        <WhyDifferent />
        <BusinessModel />
        <TechnologySection />
        <Roadmap />
      </main>
      <SiteFooter />
    </div>
  );
}
