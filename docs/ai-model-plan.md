# NajjoDam AI model plan: crop and freshness detection

> **Round 1 rule:** Aethermind 2026 does not allow AI/ML, backend or API code in the repo before
> **Dec 11, 12:00 PM**. This file is a plan only. Training scripts, the model file and the browser
> inference code are added during the Dec 11–20 build sprint.

## 1. What the model has to do

From each of the 3 crate photos (top, middle, random handful), answer three questions:

1. **Is this produce at all?** If not, ask the agent to take the photo again.
2. **Which crop is it?** (tomato, banana or guava at launch)
3. **What quality grade?** A (premium), B (starting to soften) or C (ripe or bruised: processing)

The grade probabilities become a **freshness score (0–100)**, which feeds the shelf-life engine
and the buyer router that already exist in the prototype.

## 2. Why a CNN, and which one

A convolutional neural network (CNN) learns visual patterns such as colour, spots, wrinkles and
bruises straight from labelled photos. We do not train one from scratch: that needs millions of
images. We use **transfer learning**:

- Start from **MobileNetV3-Small**, a CNN already trained on ImageNet (1.2 million everyday
  photos). It already "knows" edges, textures and colours.
- Replace its last layer with our own classes and **fine-tune** it on produce photos.
- MobileNetV3-Small is built for phones: about **2.5 million parameters**, roughly **6 MB** after
  compression, and fast enough to run inside the browser (target: 30–50 ms per photo).

Bigger models (ResNet, EfficientNet-B3, ViT) would be slightly more accurate but too heavy for a
cheap Android phone at a rural haat with weak internet.

## 3. Classes

**Launch (9 classes) = 3 crops × 3 grades**

| Class | Main source | Goes to |
|---|---|---|
| `tomato_grade_a` | SAU Dhaka Tomato dataset: Fresh + unblemished Mature (original 2,986 photos only, never the pre-augmented folder) | Supermarket |
| `tomato_grade_b` | Our own Dhaka bazar photos of early-softening tomatoes | Wholesaler / restaurant |
| `tomato_grade_c` | SAU Dhaka Tomato: Defect, plus rotten tomatoes from Kaggle and our 4-day-old photos | Sauce / puree processor |
| `banana_grade_a/b/c` | FruitNet banana (Good → A, Mixed → B, Bad → C) + Banana & Guava dataset 2024 (Class A / B / Defect) | Supermarket / Horeca / bakery |
| `guava_grade_a/b/c` | FruitNet guava (same mapping) + Banana & Guava dataset 2024 | Supermarket / Horeca / juice & jam |

Known weak spots, to fix with our own photos:

- `tomato_grade_b` has no public dataset. We must photograph softening tomatoes ourselves.
- FruitNet's "Mixed" folder means photos with both good and bad fruit, not "medium" fruit. Check
  each image by hand before using it as Grade B.

## 4. Scaling to more crops: a two-stage design

A single "crop × grade" output does not scale: 20 crops would mean 60 classes and every new crop
forces a full retrain. From Phase 2 we split the job:

1. **Stage 1, crop detector:** one shared MobileNetV3 backbone with a head that says which crop it
   is, or **"not produce"**.
2. **Stage 2, grade heads:** a small grading head per crop (A / B / C) on the same backbone.

Adding mango then means: collect mango photos, add "mango" to the crop head, train a mango grade
head. The other crops' grade heads stay as they are.

## 5. Season-aware detection

The website already detects the current Bangladeshi season (Rabi, Kharif-1, Kharif-2) from the
date, with a manual override and an "all crops" option.

The model uses the same season as a **hint**:

- Crops harvested this season keep their normal probability.
- Out-of-season crops are down-weighted, not removed, because stored produce exists.
- If the agent picked a crop by hand, the model only checks that the photos match it and grades it.

This cuts confusion between look-alike crops that never share a market (for example guava and
green mango), without blocking real out-of-season stock.

## 6. Training plan (Google Colab or Kaggle, free T4 GPU)

1. **Build our own Dhaka test set first:** 30–50 phone photos per crop from a Dhaka bazar, fresh
   and ageing, on an ordinary table. Lock them in `dhaka_test/`. They are never used for training.
2. **Clean and split** the public datasets 70 / 15 / 15 (train / validation / test). Keep near-
   duplicate photos in the same split. Balance to about 500–800 images per class.
3. **Augment** for real market conditions: brightness, contrast, rotation, crops, slight blur.
4. **Fine-tune** MobileNetV3-Small at 224 × 224 for 15–20 epochs with label smoothing (0.1), so the
   model is not over-confident.
5. **Calibrate:** fit temperature scaling (starting at T = 2.5) on the validation set so that
   "80% sure" really means right about 80% of the time.
6. **Evaluate honestly on `dhaka_test/`:** per-class precision, recall, F1 and the confusion
   matrix. Never quote a dataset paper's accuracy as ours.
7. **Export** to ONNX (opset 17) and quantise to INT8 or FP16 so the file stays around 6 MB.

## 7. How it runs on the phone

1. The agent takes 3 live photos (no gallery uploads).
2. Each photo is resized to 224 × 224 and normalised.
3. `onnxruntime-web` runs the model in the browser. No server, no cost per scan, works offline once
   the page and model are cached.
4. Softmax with temperature T gives probabilities. If the best crop's total probability is under
   0.55, the photo is rejected as "not produce / unclear, please retake".
5. Freshness per photo = 1.0 × P(A) + 0.55 × P(B) + 0.15 × P(C), averaged over the 3 photos.
6. If the 3 photos differ by more than 12 points, confidence drops from High to Medium and the
   shelf-life window widens from ±15% to ±25%.

## 8. Build sprint timeline (Dec 11–20)

| Day | Work |
|---|---|
| Dec 11–12 | Collect and label Dhaka photos; organise the 9 class folders |
| Dec 13–14 | Train, calibrate, evaluate on `dhaka_test/`, export ONNX |
| Dec 15 | Connect the model to the existing UI: one real scan end to end |
| Dec 16–17 | Offline cache for the model, live weather, saving scans |
| Dec 18–20 | Test on cheap Android phones, demo rehearsal with real fruit |

## 9. What to show judges

- The confusion matrix and F1 per class on **our own Dhaka photos**.
- A live scan of a fresh and a 4-day-old tomato on Demo Day.
- The "not produce" rejection (point the camera at a shoe).
- Airplane mode: the scan still works.
