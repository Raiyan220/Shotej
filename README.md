# NajjoDam (ন্যায্যদাম) — Fair price for fresh produce

> **Round 1 Static Frontend Prototype** for **Aethermind 2026 (BRAC University National Innovation Challenge)**.  
> Hub agents photograph a crate with an ordinary phone. NajjoDam grades the produce, estimates how many hours it will stay fresh, and finds the buyer who pays the most after transport.

**Track:** 01 · Agriculture (Agritech) **UN SDG targets:** 12.3 (primary, halve food loss), 2.3 (small-farmer income), 8.10 (access to finance, Phase 2)

## Round 1 Compliance Notice
Per Aethermind 2026 Section 5.3, this Round 1 submission is a **100% static frontend-only Next.js (App Router) + TypeScript + Tailwind CSS** prototype. All simulated demo data (Tomato, Banana, Guava, buyer bids, and SDG metrics) lives in `src/data/mockData.ts`. Live Edge AI (`onnxruntime-web`), `crops.json` Q10 physics, Open-Meteo weather forecasts, and Supabase sync will launch during the Dec 11–20 build sprint.

## Core Screens
1. **Check a crate:** Pick the crop (Tomato, Banana, Guava; Mango in Phase 2), batch weight and how the crate is kept, add 3 photos, and get a quality grade, freshness score and an estimate of how many hours it will stay fresh, shown on a timeline of which buyers can still take it. Buyers are ranked by value after transport; those who can't receive it in time are ruled out.
2. **Buyer prices:** Editable price per kg for each buyer. Changing a price re-ranks the buyers on the first tab straight away.
3. **Certificate:** QR quality certificate with the hub area only (no farmer name, phone or GPS), and a simulated delivery confirmation that adds to the read-only sales record.
4. **Impact:** Food saved from spoilage (UN SDG 12.3), extra farmer income per kg (SDG 2.3), and the sales history for future credit (SDG 8.10, Phase 2).

## Story Sections
Alongside the interactive demo, the page explains the case for NajjoDam: the problem (cold-storage and transport gaps, crop-level losses with sources), how it works, who it helps (farmers, hub agents, buyers, processors), impact on Bangladesh (UN SDG 12.3, 2.3 and 8.10 with how each is measured, plus pilot and scale projections), market size and target customers, how it differs from other agritech tools, the business model, the planned technology (on-phone AI pipeline, shelf-life formula with a worked example, training datasets), and the roadmap.

## Local Development
```bash
npm install
npm run dev
```

## AI Tools Used (Section 7.2 Disclosure)
- **Antigravity / Gemini:** Used for Round 1 Next.js + TypeScript + Tailwind UI scaffolding and `mockData.ts` structuring.
- **Claude Code (Anthropic):** Used to review the Round 1 prototype and fix bugs (unique batch IDs per verified delivery, plain-text QR passport payload, SDG cards updating from the ledger, mobile scroll to scan result) to redesign the UI with plain-language labels, and to write the problem, impact, comparison, business-model, market, technology and roadmap sections.

## License
MIT License — see [LICENSE](./LICENSE).
