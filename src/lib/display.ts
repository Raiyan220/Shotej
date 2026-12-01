import {
  CROP_CATALOG,
  SEASONS,
  type BuyerBid,
  type CatalogCrop,
  type CropId,
  type GradeLetter,
  type QualityGrade,
  type SeasonId,
} from "@/data/mockData";

export type Tone = "good" | "warn" | "urgent";

export const TONE_CLASSES: Record<Tone, { pill: string; dot: string; text: string }> = {
  good: {
    pill: "bg-brand-50 text-brand-800 ring-brand-200",
    dot: "bg-brand-600",
    text: "text-brand-700",
  },
  warn: {
    pill: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
    text: "text-amber-700",
  },
  urgent: {
    pill: "bg-red-50 text-red-800 ring-red-200",
    dot: "bg-red-600",
    text: "text-red-700",
  },
};

/** Plain-language meaning of each grade, shown next to the letter. */
export const GRADE_INFO: Record<
  QualityGrade,
  { letter: GradeLetter; meaning: string; meaningBn: string; tone: Tone }
> = {
  "Grade A": {
    letter: "A",
    meaning: "Best quality: firm, no damage",
    meaningBn: "সেরা মান: শক্ত, কোনো দাগ নেই",
    tone: "good",
  },
  "Grade B": {
    letter: "B",
    meaning: "Good: starting to get soft",
    meaningBn: "ভালো: একটু নরম হতে শুরু করেছে",
    tone: "warn",
  },
  "Grade C-Salvage": {
    letter: "C",
    meaning: "Very ripe or bruised: best for sauce, juice or cake",
    meaningBn: "বেশি পাকা বা দাগ আছে: সস, জুস বা কেকের জন্য ভালো",
    tone: "urgent",
  },
};

export const CONFIDENCE_BN: Record<string, string> = {
  High: "বেশি",
  Medium: "মাঝারি",
  Low: "কম",
};

/** What the agent should do, based on the shortest time the crate is expected to last. */
export function freshnessAdvice(minHours: number): { label: string; labelBn: string; tone: Tone } {
  if (minHours < 48)
    return { label: "Sell within 2 days", labelBn: "২ দিনের মধ্যে বিক্রি করুন", tone: "urgent" };
  if (minHours < 96)
    return { label: "Sell within 2–4 days", labelBn: "২–৪ দিনের মধ্যে বিক্রি করুন", tone: "warn" };
  return { label: "Fresh for 4+ days", labelBn: "৪ দিনের বেশি তাজা থাকবে", tone: "good" };
}

export function hoursToDays(hours: number): string {
  const days = hours / 24;
  return days < 1 ? `${hours} hours` : `${Number(days.toFixed(1))} days`;
}

export function hoursToDaysBn(hours: number): string {
  const days = hours / 24;
  const text = days < 1 ? `${hours} ঘণ্টা` : `${Number(days.toFixed(1))} দিন`;
  return text.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export type RuleOut = "grade" | "time" | null;

export interface RankedRoute extends BuyerBid {
  /** This buyer's price for the crate's grade; null if they don't take it. */
  pricePerKg: number | null;
  netPerKg: number;
  netProfitTk: number;
  requiredHours: number;
  fitsWindow: boolean;
  ruledOut: RuleOut;
}

/**
 * Buyers for the crop, best first. A buyer is usable only if they buy this
 * grade AND delivery time plus their own handling time fits inside the
 * shortest shelf-life estimate. Usable buyers are ranked by price minus transport.
 */
export function rankBuyers(
  bids: BuyerBid[],
  cropId: CropId,
  grade: QualityGrade,
  weightKg: number,
  windowMinHours: number
): RankedRoute[] {
  const letter = GRADE_INFO[grade].letter;
  return bids
    .filter((b) => b.cropId === cropId)
    .map((bid) => {
      const pricePerKg = bid.prices[letter];
      const requiredHours = bid.transitHours + bid.bufferHours;
      const ruledOut: RuleOut =
        pricePerKg === null ? "grade" : requiredHours > windowMinHours ? "time" : null;
      const netPerKg = (pricePerKg ?? 0) - bid.transportCostPerKg;
      return {
        ...bid,
        pricePerKg,
        netPerKg,
        netProfitTk: netPerKg * weightKg,
        requiredHours,
        fitsWindow: ruledOut === null,
        ruledOut,
      };
    })
    .sort((a, b) => {
      if (a.fitsWindow !== b.fitsWindow) return a.fitsWindow ? -1 : 1;
      return b.netProfitTk - a.netProfitTk;
    });
}

export const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

/** "tomatoes", "bananas", "guavas": for sentences about a crate of produce. */
export const cropPlural = (nameEn: string) => {
  const lower = nameEn.toLowerCase();
  return lower.endsWith("o") ? `${lower}es` : `${lower}s`;
};

/* -------------------------------------------------------------- Seasons */

/** The Bangladeshi cropping season for a date (month 1–12). */
export function seasonForMonth(month: number): SeasonId {
  return SEASONS.find((s) => s.months.includes(month))?.id ?? "winter";
}

export function currentSeason(date = new Date()): SeasonId {
  return seasonForMonth(date.getMonth() + 1);
}

/** Crops harvested in a season, live crops first, then by name. */
export function cropsForSeason(season: SeasonId | "all"): CatalogCrop[] {
  const order: Record<CatalogCrop["status"], number> = { live: 0, next: 1, planned: 2 };
  const months = season === "all" ? null : SEASONS.find((s) => s.id === season)!.months;
  return CROP_CATALOG.filter((c) => !months || c.months.some((m) => months.includes(m))).sort(
    (a, b) => order[a.status] - order[b.status] || a.nameEn.localeCompare(b.nameEn)
  );
}

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_BN = ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];

/** "All year" or a compact list like "Nov–Mar" / "Jul–Sep, Feb–Mar". */
export function formatMonths(months: number[], bn = false): string {
  const names = bn ? MONTH_BN : MONTH_SHORT;
  if (months.length === 12) return bn ? "সারা বছর" : "All year";
  const set = new Set(months);
  const runs: [number, number][] = [];
  // Walk the calendar once, starting after a gap, so runs that wrap the year join up
  const start = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find((m) => !set.has(m))!;
  let runStart: number | null = null;
  for (let i = 1; i <= 12; i++) {
    const m = ((start - 1 + i) % 12) + 1;
    if (set.has(m) && runStart === null) runStart = m;
    const next = (m % 12) + 1;
    if (set.has(m) && !set.has(next) && runStart !== null) {
      runs.push([runStart, m]);
      runStart = null;
    }
  }
  return runs
    .map(([a, b]) => (a === b ? names[a - 1] : `${names[a - 1]}–${names[b - 1]}`))
    .join(", ");
}

/* --------------------------------------------------------------- Bangla */

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Number with Indian grouping, written in Bangla digits (14,700 → ১৪,৭০০). */
export function bnNumber(n: number): string {
  return n.toLocaleString("en-IN").replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
