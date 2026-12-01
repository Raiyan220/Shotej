import type { BuyerBid, CropId, QualityGrade } from "@/data/mockData";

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
  { letter: string; meaning: string; tone: Tone }
> = {
  "Grade A": { letter: "A", meaning: "Premium: firm, no visible damage", tone: "good" },
  "Grade B": { letter: "B", meaning: "Good: starting to soften", tone: "warn" },
  "Grade C-Salvage": {
    letter: "C",
    meaning: "Ripe or bruised: best for processing",
    tone: "urgent",
  },
};

/** What the agent should do, based on the shortest time the crate is expected to last. */
export function freshnessAdvice(minHours: number): { label: string; tone: Tone } {
  if (minHours < 48) return { label: "Sell within 2 days", tone: "urgent" };
  if (minHours < 96) return { label: "Sell within 2–4 days", tone: "warn" };
  return { label: "Fresh for 4+ days", tone: "good" };
}

export function hoursToDays(hours: number): string {
  const days = hours / 24;
  return days < 1 ? `${hours} hours` : `${Number(days.toFixed(1))} days`;
}

export interface RankedRoute extends BuyerBid {
  netPerKg: number;
  netProfitTk: number;
  requiredHours: number;
  fitsWindow: boolean;
}

/**
 * Buyers for the crop, best first. A buyer is only usable if delivery time plus
 * the buyer's own handling time fits inside the shortest shelf-life estimate.
 */
export function rankBuyers(
  bids: BuyerBid[],
  cropId: CropId,
  weightKg: number,
  windowMinHours: number
): RankedRoute[] {
  return bids
    .filter((b) => b.cropId === cropId)
    .map((bid) => {
      const netPerKg = bid.bidPricePerKg - bid.transportCostPerKg;
      const requiredHours = bid.transitHours + bid.bufferHours;
      return {
        ...bid,
        netPerKg,
        netProfitTk: netPerKg * weightKg,
        requiredHours,
        fitsWindow: requiredHours <= windowMinHours,
      };
    })
    .sort((a, b) => {
      if (a.fitsWindow !== b.fitsWindow) return a.fitsWindow ? -1 : 1;
      return b.netProfitTk - a.netProfitTk;
    });
}

export const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
