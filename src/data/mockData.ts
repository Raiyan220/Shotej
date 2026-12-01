export type CropId = "tomato" | "banana" | "guava";
export type HandlingMode = "open_truck" | "shaded_shed" | "cool_room";
export type QualityGrade = "Grade A" | "Grade B" | "Grade C-Salvage";
export type GradeLetter = "A" | "B" | "C";
export type ConfidenceLevel = "High" | "Medium" | "Low";
export type BuyerTier = 1 | 2 | 3;

export interface CropInfo {
  id: CropId;
  nameEn: string;
  nameBn: string;
  distressPricePerKg: number;
  baseLossPct: number;
}

/** Price per kg for each grade. null = this buyer does not take that grade. */
export type GradePrices = Record<GradeLetter, number | null>;

export interface BuyerBid {
  id: string;
  name: string;
  tier: BuyerTier;
  tierLabel: string;
  cropId: CropId;
  prices: GradePrices;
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

/** The three crops the grading AI will support at launch. */
export const CROPS: CropInfo[] = [
  { id: "tomato", nameEn: "Tomato", nameBn: "টমেটো", distressPricePerKg: 18, baseLossPct: 28 },
  { id: "banana", nameEn: "Banana", nameBn: "কলা", distressPricePerKg: 22, baseLossPct: 20 },
  { id: "guava", nameEn: "Guava", nameBn: "পেয়ারা", distressPricePerKg: 25, baseLossPct: 35 },
];

/* ------------------------------------------------------------ Seasons */

export type SeasonId = "winter" | "summer" | "monsoon";

/** Bangladesh's three cropping seasons, by calendar month (1 = January). */
export const SEASONS: {
  id: SeasonId;
  nameEn: string;
  nameBn: string;
  months: number[];
  range: string;
}[] = [
  { id: "winter", nameEn: "Winter (Rabi)", nameBn: "রবি", months: [11, 12, 1, 2], range: "Nov–Feb" },
  { id: "summer", nameEn: "Summer (Kharif-1)", nameBn: "খরিফ-১", months: [3, 4, 5, 6], range: "Mar–Jun" },
  { id: "monsoon", nameEn: "Monsoon (Kharif-2)", nameBn: "খরিফ-২", months: [7, 8, 9, 10], range: "Jul–Oct" },
];

export type CatalogStatus = "live" | "next" | "planned";

export interface CatalogCrop {
  id: string;
  nameEn: string;
  nameBn: string;
  kind: "Fruit" | "Vegetable";
  /** Typical harvest months in Bangladesh (approximate). */
  months: number[];
  status: CatalogStatus;
  /** Icon colour for crops without a drawn icon. */
  color: string;
  note?: string;
}

const ALL_YEAR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/**
 * Perishable crops sold through Bangladeshi haats. "live" crops can be checked
 * in the demo; the rest are added as training photos are collected.
 */
export const CROP_CATALOG: CatalogCrop[] = [
  { id: "tomato", nameEn: "Tomato", nameBn: "টমেটো", kind: "Vegetable", months: [11, 12, 1, 2, 3], status: "live", color: "#D64532" },
  { id: "banana", nameEn: "Banana", nameBn: "কলা", kind: "Fruit", months: ALL_YEAR, status: "live", color: "#E8B52E" },
  { id: "guava", nameEn: "Guava", nameBn: "পেয়ারা", kind: "Fruit", months: [7, 8, 9, 2, 3], status: "live", color: "#8DB33F" },
  { id: "mango", nameEn: "Mango", nameBn: "আম", kind: "Fruit", months: [5, 6, 7], status: "next", color: "#EDA23A", note: "Phase 2, summer 2027" },
  { id: "litchi", nameEn: "Litchi", nameBn: "লিচু", kind: "Fruit", months: [5, 6], status: "planned", color: "#C2414B" },
  { id: "watermelon", nameEn: "Watermelon", nameBn: "তরমুজ", kind: "Fruit", months: [3, 4, 5], status: "planned", color: "#3E8E4F" },
  { id: "pineapple", nameEn: "Pineapple", nameBn: "আনারস", kind: "Fruit", months: [6, 7, 8], status: "planned", color: "#D9A82B", note: "Thick skin: needs extra research" },
  { id: "jackfruit", nameEn: "Jackfruit", nameBn: "কাঁঠাল", kind: "Fruit", months: [5, 6, 7, 8], status: "planned", color: "#9BAA3A", note: "Thick skin: needs extra research" },
  { id: "papaya", nameEn: "Papaya", nameBn: "পেঁপে", kind: "Fruit", months: ALL_YEAR, status: "planned", color: "#E98A2C" },
  { id: "hog-plum", nameEn: "Hog plum", nameBn: "আমড়া", kind: "Fruit", months: [8, 9, 10], status: "planned", color: "#A3B83A" },
  { id: "cauliflower", nameEn: "Cauliflower", nameBn: "ফুলকপি", kind: "Vegetable", months: [11, 12, 1, 2], status: "planned", color: "#D8CFA8" },
  { id: "cabbage", nameEn: "Cabbage", nameBn: "বাঁধাকপি", kind: "Vegetable", months: [11, 12, 1, 2], status: "planned", color: "#8FBF6A" },
  { id: "bean", nameEn: "Flat bean", nameBn: "শিম", kind: "Vegetable", months: [11, 12, 1, 2], status: "planned", color: "#5E9A4C" },
  { id: "cucumber", nameEn: "Cucumber", nameBn: "শসা", kind: "Vegetable", months: [3, 4, 5, 6], status: "planned", color: "#4F8A3C" },
  { id: "okra", nameEn: "Okra", nameBn: "ঢেঁড়স", kind: "Vegetable", months: [5, 6, 7, 8, 9], status: "planned", color: "#6AA04B" },
  { id: "bitter-gourd", nameEn: "Bitter gourd", nameBn: "করলা", kind: "Vegetable", months: [4, 5, 6, 7, 8], status: "planned", color: "#3F7F3A" },
  { id: "brinjal", nameEn: "Brinjal", nameBn: "বেগুন", kind: "Vegetable", months: ALL_YEAR, status: "planned", color: "#6B3C7A", note: "Inner pests: needs extra research" },
  { id: "green-chilli", nameEn: "Green chilli", nameBn: "কাঁচা মরিচ", kind: "Vegetable", months: ALL_YEAR, status: "planned", color: "#3B8A2F" },
];

/* ------------------------------------------------------ Storage modes */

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

/* ------------------------------------------------- Simulated scan results */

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

/* ---------------------------------------------------- Demo buyer prices */

export const INITIAL_BUYER_BIDS: BuyerBid[] = [
  // Tomato
  {
    id: "bid-tom-1",
    name: "Dhaka Urban Superstore",
    tier: 1,
    tierLabel: "Supermarket",
    cropId: "tomato",
    prices: { A: 58, B: 48, C: null },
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
    prices: { A: 50, B: 46, C: 30 },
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
    prices: { A: 36, B: 34, C: 32 },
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
    prices: { A: 54, B: 45, C: null },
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
    prices: { A: 48, B: 45, C: 28 },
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
    prices: { A: 38, B: 36, C: 34 },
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
    prices: { A: 65, B: 54, C: null },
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
    prices: { A: 55, B: 52, C: 33 },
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
    prices: { A: 41, B: 39, C: 37 },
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
