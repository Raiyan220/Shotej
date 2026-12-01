export type CropId = "tomato" | "banana" | "guava";
export type HandlingMode = "open_truck" | "shaded_shed" | "cool_room";
export type QualityGrade = "Grade A" | "Grade B" | "Grade C-Salvage";
export type ConfidenceLevel = "High" | "Medium" | "Low";
export type BuyerTier = 1 | 2 | 3;

export interface CropInfo {
  id: CropId;
  nameEn: string;
  nameBn: string;
  distressPricePerKg: number;
  baseLossPct: number;
}

export interface BuyerBid {
  id: string;
  name: string;
  tier: BuyerTier;
  tierLabel: string;
  cropId: CropId;
  bidPricePerKg: number;
  transportCostPerKg: number;
  transitHours: number;
  bufferHours: number;
  location: string;
}

export interface SimulatedScanResult {
  cropId: CropId;
  handlingMode: HandlingMode;
  freshnessScore: number;
  grade: QualityGrade;
  windowMinHours: number;
  windowMaxHours: number;
  confidence: ConfidenceLevel;
  photoAgreementNote: string;
}

export interface VerifiedLedgerEntry {
  batchId: string;
  hubLocation: string;
  cropName: string;
  grade: QualityGrade;
  weightKg: number;
  shelfLifeWindow: string;
  windowMinHours: number;
  buyerName: string;
  netProfitTk: number;
  verifiedAt: string;
}

export const MOCKUP_BADGE_TEXT =
  "Round 1 Static Mockup — Live Edge AI & Sync Launches Dec 11";

export const CROPS: CropInfo[] = [
  { id: "tomato", nameEn: "Tomato", nameBn: "টমেটো", distressPricePerKg: 18, baseLossPct: 28 },
  { id: "banana", nameEn: "Banana", nameBn: "কলা", distressPricePerKg: 22, baseLossPct: 20 },
  { id: "guava", nameEn: "Guava", nameBn: "পেয়ারা", distressPricePerKg: 25, baseLossPct: 35 },
];

export const HANDLING_MODES: {
  id: HandlingMode;
  label: string;
  description: string;
  effect: string;
}[] = [
  {
    id: "open_truck",
    label: "Open truck",
    description: "On the road in the sun, about 4°C hotter than the air.",
    effect: "Spoils fastest",
  },
  {
    id: "shaded_shed",
    label: "Shaded shed",
    description: "Under a roof, at the outside temperature.",
    effect: "Normal",
  },
  {
    id: "cool_room",
    label: "Cool room",
    description: "Kept at a steady 13°C.",
    effect: "Lasts longest",
  },
];

export const SIMULATED_SCANS: Record<
  "fresh" | "aging",
  Record<CropId, SimulatedScanResult>
> = {
  fresh: {
    tomato: {
      cropId: "tomato",
      handlingMode: "open_truck",
      freshnessScore: 88,
      grade: "Grade A",
      windowMinHours: 64,
      windowMaxHours: 86,
      confidence: "High",
      photoAgreementNote: "All 3 photos agree (within 6 points)",
    },
    banana: {
      cropId: "banana",
      handlingMode: "open_truck",
      freshnessScore: 84,
      grade: "Grade A",
      windowMinHours: 52,
      windowMaxHours: 70,
      confidence: "High",
      photoAgreementNote: "All 3 photos agree (within 8 points)",
    },
    guava: {
      cropId: "guava",
      handlingMode: "open_truck",
      freshnessScore: 90,
      grade: "Grade A",
      windowMinHours: 78,
      windowMaxHours: 106,
      confidence: "High",
      photoAgreementNote: "All 3 photos agree (within 5 points)",
    },
  },
  aging: {
    tomato: {
      cropId: "tomato",
      handlingMode: "open_truck",
      freshnessScore: 56,
      grade: "Grade B",
      windowMinHours: 35,
      windowMaxHours: 48,
      confidence: "High",
      photoAgreementNote: "All 3 photos agree (within 9 points)",
    },
    banana: {
      cropId: "banana",
      handlingMode: "open_truck",
      freshnessScore: 42,
      grade: "Grade C-Salvage",
      windowMinHours: 22,
      windowMaxHours: 34,
      confidence: "Medium",
      photoAgreementNote: "Middle of crate is riper than the top (14 points)",
    },
    guava: {
      cropId: "guava",
      handlingMode: "open_truck",
      freshnessScore: 48,
      grade: "Grade C-Salvage",
      windowMinHours: 28,
      windowMaxHours: 42,
      confidence: "Medium",
      photoAgreementNote: "Random handful shows more bruising (13 points)",
    },
  },
};

export function getSimulatedScan(
  preset: "fresh" | "aging",
  cropId: CropId,
  handlingMode: HandlingMode
): SimulatedScanResult {
  const base = SIMULATED_SCANS[preset][cropId];
  const multiplier =
    handlingMode === "cool_room" ? 1.55 : handlingMode === "shaded_shed" ? 1.2 : 1.0;

  return {
    ...base,
    handlingMode,
    windowMinHours: Math.round(base.windowMinHours * multiplier),
    windowMaxHours: Math.round(base.windowMaxHours * multiplier),
  };
}

export const INITIAL_BUYER_BIDS: BuyerBid[] = [
  // Tomato
  {
    id: "bid-tom-1",
    name: "Dhaka Urban Superstore",
    tier: 1,
    tierLabel: "Supermarket",
    cropId: "tomato",
    bidPricePerKg: 58,
    transportCostPerKg: 6,
    transitHours: 14,
    bufferHours: 48,
    location: "Dhaka North",
  },
  {
    id: "bid-tom-2",
    name: "Karwan Wholesale & Horeca",
    tier: 2,
    tierLabel: "Wholesaler / restaurant",
    cropId: "tomato",
    bidPricePerKg: 46,
    transportCostPerKg: 4,
    transitHours: 8,
    bufferHours: 24,
    location: "Dhaka Central",
  },
  {
    id: "bid-tom-3",
    name: "Gazipur Sauce & Puree Kitchen",
    tier: 3,
    tierLabel: "Processor (sauce & puree)",
    cropId: "tomato",
    bidPricePerKg: 34,
    transportCostPerKg: 3,
    transitHours: 4,
    bufferHours: 6,
    location: "Gazipur",
  },
  // Banana
  {
    id: "bid-ban-1",
    name: "Dhaka Retail Mart Chain",
    tier: 1,
    tierLabel: "Supermarket",
    cropId: "banana",
    bidPricePerKg: 54,
    transportCostPerKg: 5,
    transitHours: 12,
    bufferHours: 48,
    location: "Dhaka",
  },
  {
    id: "bid-ban-2",
    name: "Banani Hotel & Cafe Supply",
    tier: 2,
    tierLabel: "Wholesaler / restaurant",
    cropId: "banana",
    bidPricePerKg: 45,
    transportCostPerKg: 4,
    transitHours: 7,
    bufferHours: 20,
    location: "Dhaka",
  },
  {
    id: "bid-ban-3",
    name: "Mirpur Bakery & Pulp Kitchen",
    tier: 3,
    tierLabel: "Bakery & pulp kitchen",
    cropId: "banana",
    bidPricePerKg: 36,
    transportCostPerKg: 2,
    transitHours: 3,
    bufferHours: 5,
    location: "Mirpur, Dhaka",
  },
  // Guava
  {
    id: "bid-gua-1",
    name: "Gulshan Fresh Superstore",
    tier: 1,
    tierLabel: "Supermarket",
    cropId: "guava",
    bidPricePerKg: 65,
    transportCostPerKg: 6,
    transitHours: 14,
    bufferHours: 48,
    location: "Dhaka",
  },
  {
    id: "bid-gua-2",
    name: "Uttara Restaurant & Juice Bar",
    tier: 2,
    tierLabel: "Wholesaler / restaurant",
    cropId: "guava",
    bidPricePerKg: 52,
    transportCostPerKg: 4,
    transitHours: 8,
    bufferHours: 22,
    location: "Uttara, Dhaka",
  },
  {
    id: "bid-gua-3",
    name: "Savar Juice & Jam Kitchen",
    tier: 3,
    tierLabel: "Juice & jam maker",
    cropId: "guava",
    bidPricePerKg: 39,
    transportCostPerKg: 3,
    transitHours: 4,
    bufferHours: 6,
    location: "Savar",
  },
];

export const INITIAL_VERIFIED_LEDGER: VerifiedLedgerEntry[] = [
  {
    batchId: "NJ-BOG-2026-041",
    hubLocation: "Bogura Hub #04",
    cropName: "Tomato (টমেটো)",
    grade: "Grade B",
    weightKg: 350,
    shelfLifeWindow: "35–48 hours",
    windowMinHours: 35,
    buyerName: "Gazipur Sauce & Puree Kitchen",
    netProfitTk: 10850,
    verifiedAt: "Today, 10:15 AM",
  },
];

export const SDG_IMPACT_METRICS = {
  sdg123DivertedKg: 1420,
  sdg123BaselineSpoilagePct: 28,
  sdg23AvgUpliftTkPerKg: 13.5,
  sdg23DistressBaselineTkPerKg: 18,
  totalBatchesVerified: 14,
};
