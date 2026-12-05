# Shotej — 3-Minute Screen-Share + Voiceover Video Guide

> **Download the printable visual PDF guide:** [Shotej-Video-Recording-Guide.pdf](Shotej-Video-Recording-Guide.pdf)

**Format:** Screen recording + voiceover only (no webcam or produce props needed). Upload to YouTube as **Public** or **Unlisted**, **3:00 maximum**.  
**Website to keep open:** `https://shotej.vercel.app` (in English, 100% zoom, bookmarks bar hidden).  
**Rulebook reminders:** Describe live AI, Open-Meteo weather API, and syncing in the **future tense** (*"will run"*), and state clearly that on-screen numbers are simulated.

---

## Step 1A (0:00–0:10) — Open on Hero & Jump to Problem
![Hero and navigation bar](video-guide-images/01-hero-and-nav.png)

**What to click / show:**
1. Start recording while viewing the top of `https://shotej.vercel.app`.
2. Point briefly to the top dark notice bar (*Demo version*).
3. At **0:10**, click **`Problem`** in the top navigation bar.

**Read aloud:**
> "Everyone blames middlemen when Bangladeshi farmers get low prices. But the real reason is time: once a farmer harvests tomatoes, bananas, or guavas without cold storage, the crop starts spoiling immediately."

---

## Step 1B (0:10–0:25) — Highlight Bangladesh Spoilage Stats
![Problem section stats](video-guide-images/02-problem.png)

**What to click / show:**
1. Keep the 3 stat cards (**`>90%`**, **`<2%`**, **`20–44%`**) centered on screen while reading.
2. At **0:25**, click **`How it works`** in the top navigation bar.

**Read aloud:**
> "Over 90% of Bangladesh's cold storage holds potatoes, and under 2% of farm transport is refrigerated. So 20 to 44 percent of fruit and vegetables are lost after harvest—up to 2.6 billion dollars a year. A farmer can't wait two days for a better offer, so they're forced to sell cheap or watch it rot."

---

## Step 2 (0:25–0:45) — Introduce Shotej & Explain Static Prototype
![How it works and static prototype banner](video-guide-images/03-how-and-banner.png)

**What to click / show:**
1. Show the 3-step **How it works** cards on screen.
2. Point briefly to the top static-prototype notice banner as you say *"simulated"*.
3. At **0:45**, click the green **`Try the demo`** button in the top-right.

**Read aloud:**
> "We built **Shotej**—সতেজ, meaning fresh—to put time back on the farmer's side. Existing hub agents at local haats use any smartphone—zero hardware sensors—to check a crate and match it to the best buyer before it spoils. What you're seeing today is our Round 1 interactive static prototype, so all numbers and prices on screen are simulated."

---

## Step 3A (0:45–1:15) — Demo Tab 1: "Check a crate" (Scan & Shelf Life)
![Check a crate inputs and shelf life result](video-guide-images/04-check-crate.png)

**What to click / show:**
1. Hover over **Step 1 (Winter / Rabi)** and the 3 launch crops (**Tomato, Banana, Guava** + Mango Phase 2).
2. Keep **Tomato**, **350 kg**, **Open truck**, and **`Older crate`** selected.
3. Click **`Check freshness`** (1-second progress animation) → point to **Grade B** and **35–48 hours**.

**Read aloud:**
> "Let's check a crate. The app detects the current season—Winter—and shows the three locally available launch crops: Tomato, Banana, and Guava, with Mango planned for summer Phase 2.
> A hub agent takes three live photos—top, middle, and a random handful—so good fruit on top can't hide bruised fruit underneath. In our build sprint starting December 11, a lightweight MobileNetV3 AI model will run offline right inside the phone browser via ONNX Runtime Web, combining with UC Davis Q10 decay math and Open-Meteo weather forecasts.
> For this 350-kilo older tomato crate in an open truck, it outputs **Grade B** and an honest shelf-life window of **35 to 48 hours**."

---

## Step 3B (1:15–1:45) — Scroll Down: "Who should buy it?", Farmer Gain & Bangla SMS
![Who should buy it, farmer gain, and Bangla SMS](video-guide-images/05-buyers-and-sms.png)

**What to click / show:**
1. Scroll down inside **Check a crate** until **`Who should buy it?`**, **`What the farmer gains`**, and **`SMS to the farmer`** are visible.
2. Point to the crossed-out supermarket (needs 62 h), then Dhaka Wholesaler #1 (**`৳14,700`**).
3. Point to **`+৳8,400`** and the **Bangla SMS** preview box.

**Read aloud:**
> "Next, **Who should buy it?** Each buyer sets prices by grade. The supermarket is ruled out because delivery takes 62 hours—longer than the crate will last. The best match is a Dhaka wholesaler paying **14,700 taka** after transport, compared to about **6,300 taka** at a typical forced sale—an extra **8,400 taka** for the farmer.
> The farmer doesn't even need a smartphone—they receive this exact price in a **Bangla SMS**."

---

## Step 4A (1:45–1:58) — Tab 2: "Shared trucks"
![Shared trucks tab](video-guide-images/06-shared-trucks.png)

**What to click / show:**
1. Scroll back up to the 5 demo tabs and click **`Shared trucks`**.
2. Scroll slightly if needed so the pooled 1,000 kg truckload is visible.

**Read aloud:**
> "Small farmers don't need to rent a whole truck alone. In **Shared trucks**, crates from multiple farmers going to the same buyer are pooled into 1,000-kilo loads, leaving in time for the most urgent crate."

---

## Step 4B (1:58–2:05) — Tab 3: "Buyer prices"
![Buyer prices tab](video-guide-images/07-buyer-prices.png)

**What to click / show:**
1. Click the **`Buyer prices`** tab.
2. Move your cursor over one of the price boxes (e.g., Grade B) to show it can be edited live.

**Read aloud:**
> "In **Buyer prices**, simulated bids can be edited live and immediately re-rank the best buyer."

---

## Step 4C (2:05–2:15) — Tab 4: "Certificate" & Delivery Verification
![Certificate tab and confirmed sales record](video-guide-images/08-certificate.png)

**What to click / show:**
1. Click the **`Certificate`** tab.
2. Point briefly to the QR card and privacy note (hub area only, no farmer PII).
3. Click **`Buyer confirms delivery (sample)`** and point to the new entry in **`Confirmed sales record`**.

**Read aloud:**
> "Every crate travels with a privacy-safe **QR Certificate** showing only the hub area—no farmer name or exact GPS. When the buyer scans and confirms delivery, payment is released and the sale is logged into a permanent **Confirmed sales record**."

---

## Step 5 (2:15–2:35) — Business Model
![Business model section](video-guide-images/09-business-model.png)

**What to click / show:**
1. Click **`Business`** in the top navigation bar.
2. Keep the revenue rules (**`৳0`** farmer fee, **`4%`** buyer fee) and **`~51%`** Year-1 margin visible.

**Read aloud:**
> "Farmers pay zero. B2B buyers pay a 4% commission—far less than the 15 to 20 percent they currently lose to spoilage and sourcing—plus an optional 10,000-taka monthly alert for under-48-hour salvage batches. Our two-hub Year-1 pilot reaches around 51% operating margin and scales asset-light across 150 major haats."

---

## Step 6 (2:35–2:55) — UN SDG Impact & Final Close
![UN SDG Impact section](video-guide-images/10-impact-sdg.png)

**What to click / show:**
1. Click **`Impact`** in the top navigation bar.
2. Point across the **SDG 12.3**, **SDG 2.3**, and **SDG 8.10** cards while reading.
3. Optional at 2:50: scroll back to the top hero for the final sentence, then stop recording before **3:00**.

**Read aloud:**
> "We measure **UN SDG Target 12.3** in kilograms of food saved against each hub's starting spoilage, **Target 2.3** in extra taka per kilo for farmers, and **Target 8.10** in Phase 2 using verified sales histories for bank credit. Time shouldn't defeat Bangladesh's farmers—with **Shotej**, it won't."

---

## Pre-Upload Checklist
- [ ] Total length is under **3:00**
- [ ] AI, weather API, and syncing are described in **future tense** (*"will run"*), and on-screen figures are stated as **simulated**
- [ ] Uploaded to YouTube as **Public** or **Unlisted** and tested in an **Incognito** browser window
