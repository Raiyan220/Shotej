# Najjodam (ন্যায্যদাম) — তাজা ঘড়ি

> **Round 1 Static Frontend Prototype** for **Aethermind 2026 (BRAC University National Innovation Challenge)**.  
> *"Every crate has a clock"* — Sensor-free multi-crop AI shelf-life clock & net-profit B2B salvage routing for Bangladesh.

## Round 1 Compliance Notice
Per Aethermind 2026 Section 5.3, this Round 1 submission is a **100% static frontend-only Next.js (App Router) + TypeScript + Tailwind CSS** prototype. All simulated demo data (Tomato, Banana, Guava, buyer bids, and SDG metrics) lives in `src/data/mockData.ts`. Live Edge AI (`onnxruntime-web`), `crops.json` Q10 physics, Open-Meteo weather forecasts, and Supabase sync will launch during the Dec 11–20 build sprint.

## Core Screens
1. **Agent Scan (তাজা ঘড়ি):** 3-crop selector (Tomato, Banana, Guava + Mango Phase 2 preview), handling mode selector, 3-point crate photo uploader, simulated shelf-life clock, and ranked 3-tier B2B buyer routing.
2. **Buyer Bid Simulator:** Live editable Tk/kg buyer bids that dynamically re-rank Tab 1's net-profit routing.
3. **QR Quality Passport:** Privacy-safe QR card (coarse Upazila hub location only, zero farmer PII/GPS) with simulated delivery verification into the read-only Verified Harvest Ledger.
4. **SDG & Hub Impact:** Baseline-adjusted UN SDG Target 12.3, Target 2.3, and Phase 2 Target 8.10 metrics.

## Local Development
```bash
npm install
npm run dev
```

## AI Tools Used (Section 7.2 Disclosure)
- **Antigravity / Gemini:** Used for Round 1 Next.js + TypeScript + Tailwind UI scaffolding and `mockData.ts` structuring.
- **Claude Code (Anthropic):** Used to review the Round 1 prototype and fix bugs (unique batch IDs per verified delivery, plain-text QR passport payload, SDG cards updating from the ledger, mobile scroll to scan result).

## License
MIT License — see [LICENSE](./LICENSE).
