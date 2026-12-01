<p align="center"><img src="public/brand/shotej-logo.png" alt="সতেজ (Shotej) logo" width="320"></p>

# Shotej (সতেজ) — Sell crops before they spoil, at a fair price

**Take 3 photos of a crate with any phone. Shotej checks the quality, tells you how many hours the crops will stay fresh, and finds the buyer who pays the most.** Farmers stop being forced to sell cheap in a hurry.

The whole website works in **English and Bangla (বাংলা)** with one switch, in plain words a farmer can follow.

| | |
|---|---|
| **Competition** | Aethermind 2026, BRAC University National Innovation Challenge |
| **Track** | 01 · Agriculture (Agritech) |
| **UN SDG targets** | **12.3** halve food loss (primary) · **2.3** small-farmer income · **8.10** access to finance (Phase 2) |
| **Round 1 status** | Interactive static prototype. All results and prices are **simulated** and labelled as such on every page. |
| **Live prototype** | [add your Vercel link] |
| **Pitch deck (PDF)** | [add your Google Drive link] |
| **Video pitch** | [add your YouTube link] |
| **License** | MIT |

> Working title during planning: *NajjoDam*. Renamed to **Shotej** (Bangla for "fresh") to avoid confusion with an unrelated market-price site.

---

## 1. The problem

Bangladesh grows enough food; it cannot sell perishable food **in time**.

- Over **90%** of cold storage holds potatoes; under **2%** of farm transport is refrigerated.
- **20–44%** of fruit and vegetables are lost after harvest, worth **USD 1.3–2.6 billion a year**.
- Farm-to-retail price gaps reach **200–300%**.

*Source: Innovision Consulting / Embassy of the Kingdom of the Netherlands, Agro-Logistics System Mapping of Bangladesh (Feb 2026).*

Launch crops and their losses: **tomato 28%**, **banana 20%** (highest supershop loss in Dhaka, 5%) *(IFPRI / BAU, 2024)*, **guava 30–50%** *(Sultana et al., PSTU, 2021)*.

A farmer without cold storage cannot wait two days for a better offer. The middleman knows it, so the farmer sells at a deep discount or the produce rots. **The farmer loses to time, not to low prices.**

## 2. The solution: how it works

1. **Farmer** brings a crate to the local haat. No smartphone or app needed.
2. **Hub agent** takes 3 live photos: top, middle, random handful (stops the "good fruit on top" trick).
3. **On-phone AI** identifies the crop, rejects non-produce, and gives a **grade (A / B / C)** and **freshness score (0–100)**. Works offline.
4. **Shelf-life engine** turns freshness, the weather forecast and the storage mode into **hours left**, with a confidence level.
5. **Buyer router**: each buyer prices each grade. Buyers who don't take the grade, or can't receive it before it spoils, are ruled out; the rest are ranked by **price minus transport**.
   Fresh (4+ days) → supermarkets · 2–4 days → wholesalers and restaurants · under 2 days → sauce, juice, jam and bakery processors.
6. **Truck pooling:** crates from many small farmers going to the same buyer share a truck (up to 1,000 kg). Each truck leaves in time for its most urgent crate, and each farmer is paid for their own kilos.
7. **Farmer gets a Bangla SMS** with the exact price.
8. **QR quality certificate** travels with the crate (hub area only, no farmer name or GPS). Buyer scans it on delivery; payment is released from escrow.
9. Every confirmed sale builds the farmer's **verified sales history** for future bank credit.

Worked example in the prototype: older tomatoes (350 kg, grade B, open truck) last **35–48 hours**. The supermarket is ruled out (needs 62 h); the best buyer pays **৳14,700** after transport, versus **৳6,300** at a typical forced-sale price: **+৳8,400** for the farmer. *(Prices are sample figures.)*

## 3. Where each Round 1 criterion is answered

| Criterion (weight) | On the website | Key evidence |
|---|---|---|
| Problem statement & solution fit (30%) | *The problem*, *How it works*, interactive demo | Sourced loss figures; end-to-end demo from photos to buyer, truck pooling, SMS and certificate |
| Market research & target audience (25%) | *Market and customers*, *Who it helps*, *Why Shotej* | Problem size vs serviceable market vs pilot; who pays, uses and benefits; comparison with other tool types |
| Business model & scalability (20%) | *Business model*, *Market* (expansion) | 4% buyer fee + subscription; Year-1 and Year-3 monthly unit economics; asset-light hub expansion |
| Technical feasibility & frontend mockup (15%) | *Technology*, interactive demo, [docs/ai-model-plan.md](docs/ai-model-plan.md) | On-phone CNN plan, shelf-life formula with worked example, named datasets, free tool stack |
| UN SDG alignment (10%) | *Impact on Bangladesh* | Targets 12.3, 2.3, 8.10, each with how it is measured against a baseline |

## 4. Market and business model

- **Problem size:** USD 1.3–2.6 B lost a year (value lost, not revenue we can capture).
- **Serviceable market:** 150 major collection haats × 25 t/day × 300 days × ৳45/kg = **৳5,062.5 crore of trade a year** (৳202.5 crore revenue at 4%).
- **Year-1 pilot:** 2 hubs × 2 lots/day × 1 t = **৳6.48 crore of trade**, ৳28.3 lakh revenue including 2 subscriptions.
- **Revenue:** farmers pay nothing; buyers pay **4%** per delivery plus optional **৳10,000/month** early alerts for produce with under 2 days left. Hub agents earn a flat **৳200 per lot**.

| Per month | Year-1 pilot (2 hubs) | Year-3 plan (20 hubs) |
|---|---|---|
| Lots (1 t each) | 120 | 3,000 |
| Revenue | ৳2.36 lakh | ৳56 lakh |
| Operating costs | ৳1.15 lakh | ৳22 lakh |
| Net contribution | ৳1.21 lakh (~51%) | ৳34 lakh (~61%) |

*All market and financial figures are our projections at a blended wholesale price of ৳45/kg.*

## 5. What is real and what is simulated

| | Round 1 (now) | Build sprint (Dec 11–20) |
|---|---|---|
| User interface and full workflow | ✅ Working, interactive | Refined |
| Grading and freshness results | Simulated sample results | MobileNetV3-Small CNN in the browser (onnxruntime-web) |
| Shelf-life estimate | Simulated sample windows | Q10 formula with live Open-Meteo forecasts |
| Buyer prices | Editable sample prices | Stored in a database (Supabase) |
| Season detection and crop catalogue | ✅ Working (from the visitor's date) | Used as a hint for the AI |
| Truck pooling | ✅ Working planner on simulated hub crates | Real crates from the database |
| English / বাংলা switch | ✅ Whole site, remembered per browser | Bangla voice read-out for agents |
| Offline use | — | Service worker + IndexedDB queue |
| QR certificate | Plain-text QR | Shareable certificate pages |

## 6. Round 1 rule compliance

- [x] Public GitHub repository created on or after Nov 25, 2026, under a member's personal account
- [x] Open-source license (MIT)
- [x] Static frontend only: no backend, database, API, weather calls or AI/ML code before Dec 11, 12:00 PM
- [x] All demo data in [`src/data/mockData.ts`](src/data/mockData.ts); simulated results labelled on the page
- [x] Specific UN SDG target named (12.3) with how it is measured
- [x] AI tools disclosed below

## 7. Project structure

```
src/
  app/page.tsx               page layout and demo state
  components/
    SiteChrome.tsx           header, hero, how it works, footer
    AtAGlance.tsx            one-screen summary
    CheckCrate.tsx           crop picker (season-aware), result, buyers, farmer gain, SMS
  lib/i18n.tsx               English / বাংলা switch and number formatting
    PoolingTab.tsx           shared-truck planner for small farmers' crates
    OtherTabs.tsx            buyer prices, certificate, impact
    StorySections.tsx        problem, who it helps, impact, comparison, business, roadmap
    MarketAndTech.tsx        market and technology sections
  data/mockData.ts           all simulated data (crops, seasons, buyers, scans)
  lib/display.ts             buyer ranking, season detection, formatting
public/brand/                 logo files (transparent PNG, light version for dark backgrounds)
docs/ai-model-plan.md        CNN plan for the build sprint
docs/video-script.md         timed 3-minute Round 1 video script
```

Run locally:

```bash
npm install
npm run dev
```

Deploy (Vercel, free Hobby plan): sign in at vercel.com with the GitHub account that owns this repo → **Add New → Project** → import this repository → set the project name to `shotej` → **Deploy**. No settings or environment variables are needed. The site is then live at `https://shotej.vercel.app` and redeploys on every push to `main`.

## 8. Sources

- Innovision Consulting / Embassy of the Kingdom of the Netherlands (Feb 2026). *Agro-Logistics System Mapping of Bangladesh*, Executive Summary.
- IFPRI / Bangladesh Agricultural University (Apr 2024). Value-chain loss study, N = 2,457.
- Sultana et al. (2021). Post-harvest loss of guava, Patuakhali Science and Technology University.
- Datasets (planned for training): SAU Dhaka Tomato dataset (*Data in Brief*, 2023); FruitNet; Banana & Guava quality dataset (2024).
- UC Davis Postharvest Technology Center: respiration-based Q10 values (shelf-life defaults, tuned with pilot data).

## 9. AI tools used (Section 7.2 disclosure)

- **Antigravity / Gemini:** Round 1 Next.js + TypeScript + Tailwind scaffolding and `mockData.ts` structure.
- **Claude Code (Anthropic):** reviewed the prototype and fixed bugs; redesigned the UI with plain-language labels; wrote the problem, impact, market, comparison, business, technology, roadmap and at-a-glance sections; built the seasonal crop catalogue, grade-based buyer prices, farmer-gain and SMS previews; wrote the AI model plan, video script and this README; renamed the project to Shotej; built the truck-pooling planner; prepared the logo files; added the English / Bangla switch and translated the site into plain Bangla.

**Media:** the Shotej logo was chosen by the team (original in [`docs/brand/`](docs/brand/)); Claude Code removed its background, cropped and upscaled it, and made the browser icon and link-preview image from it. [Team: if the original logo was made with an AI image tool, name the tool here.] No other images, audio or video on the site are AI-generated.

## License

MIT License — see [LICENSE](./LICENSE).
