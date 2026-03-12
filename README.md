# AI Auto-Category & Tag Generator

> A production-ready, single-page React application that automatically assigns product categories, suggests sub-categories, generates 5–10 SEO tags, and detects sustainability filters — all powered by a zero-latency, client-side AI rule engine.

---

## Table of Contents

- [Overview](#overview)
- [Live Demo Videos](#live-demo-videos)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture Overview](#architecture-overview)
- [AI Prompt Design Explanation](#ai-prompt-design-explanation)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Extend](#how-to-extend)
- [JSON Output Schema](#json-output-schema)
- [Roadmap](#roadmap)

---

## Overview

The **AI Auto-Category & Tag Generator** solves a common e-commerce and content-management problem: manually categorizing thousands of products or articles is slow, inconsistent, and expensive. This tool lets you paste any product description and instantly receive:

| Output | Example |
|---|---|
| Primary Category | `Apparel` |
| Sub-Category | `Outerwear` |
| Department | `Men's` |
| SEO Tags (5–10) | `#SustainableFashion`, `#EcoFriendly`, `#RecycledMaterials` … |
| Sustainability Filters | `Recycled Material`, `Water Conscious`, `Vegan` |
| Structured JSON | Ready to write to a Postgres database |

---

## Features

- **Auto Primary Category** — Scores 10 predefined categories against the input using weighted keyword matching; longest match wins highest confidence.
- **Sub-Category Suggestion** — Drills one level deeper using a secondary keyword map scoped to the detected primary category.
- **Department Detection** — Infers `Men's`, `Women's`, `Kids'`, or a category-default department (e.g. `Technology`, `Wellness`) from pronouns and gender-specific keywords.
- **SEO Tag Generation (5–10 tags)** — Combines category name + sub-category + detected sustainability attributes + product-trait keywords into a de-duplicated set, padded to a minimum of 5 tags.
- **Sustainability Filter Detection** — Scans for 9 sustainability signals: `Recycled Material`, `Plastic-Free`, `Vegan`, `Compostable`, `Organic`, `Fair-Trade`, `Water Conscious`, `Carbon Neutral`, `Zero Waste`.
- **Live JSON Storage View** — Renders the full result as syntax-highlighted JSON in a dark code editor UI, with Copy and Force Sync buttons.
- **Animated UI** — Smooth entrance animations on result cards via Motion (Framer Motion v11+).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 6 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`) |
| Icons | Lucide React + custom imported SVGs |
| Font | Inter (UI) + Fira Code (JSON viewer) |
| Package Manager | pnpm |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (Client)                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    App.tsx  (UI Layer)                │   │
│  │                                                       │   │
│  │  ┌────────────┐   ┌─────────────┐   ┌─────────────┐  │   │
│  │  │   Header   │   │  Input Bar  │   │   Footer    │  │   │
│  │  └────────────┘   └──────┬──────┘   └─────────────┘  │   │
│  │                          │ user text                  │   │
│  │                   ┌──────▼──────┐                     │   │
│  │                   │ runAIEngine │  ◄── aiEngine.ts     │   │
│  │                   └──────┬──────┘                     │   │
│  │                          │ AIResult                   │   │
│  │          ┌───────────────┼───────────────┐            │   │
│  │          ▼               ▼               ▼            │   │
│  │  ┌──────────────┐ ┌───────────┐ ┌──────────────────┐  │   │
│  │  │  Visualized  │ │ JSON Code │ │  Sustainability   │  │   │
│  │  │  Result Card │ │  Viewer   │ │  Filter Badges   │  │   │
│  │  └──────────────┘ └───────────┘ └──────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow (step-by-step)

```
User types product description
        │
        ▼
handleSend() → 800–1 400 ms simulated delay (UX realism)
        │
        ▼
runAIEngine(input: string): AIResult
        │
        ├─► detectCategory()        → weighted keyword scoring → primary category
        │
        ├─► detectSubCategory()     → scoped keyword map       → sub-category string
        │
        ├─► detectDepartment()      → pronoun / gender lookup  → department string
        │
        ├─► detectSustainability()  → multi-filter scan        → SustainabilityFilterResult[]
        │
        └─► generateSEOTags()       → set union (category +    → string[] (5–10 tags)
                                       sub + sustainability +
                                       trait keywords)
        │
        ▼
AIResult object stored in useState(result)
        │
        ▼
React re-renders → AnimatePresence reveals result panels
```

---

## AI Prompt Design Explanation

This application implements what is known as a **"lexical AI pipeline"** — a deterministic, rules-based NLP system that mimics the outputs of a generative LLM without requiring one. Here is how each stage is designed:

### Stage 1 — Primary Category Detection (`detectCategory`)

**Design principle:** *Weighted longest-match scoring*

Every category holds a `keywords[]` array. For each keyword that appears in the lowercased input, the score is incremented by `keyword.length` (not `+1`). This rewards longer, more specific matches over short ambiguous ones.

```
Input:  "recycled ocean plastic jacket with PFC-free coating"
        ↓
"jacket" (7)  → Apparel     +7
"plastic" (7) → Electronics +7  ← ambiguous, but…
"coat" not present
"parka" not present
→ Apparel wins with score 7 (only one match, but correct)
```

If a word like `"plastic"` appears in both Apparel keywords and elsewhere, the system still wins because `"jacket"` is more discriminative. The scoring avoids false positives on short words like `"car"` being inside `"scarves"`.

---

### Stage 2 — Sub-Category Detection (`detectSubCategory`)

**Design principle:** *Scoped secondary map with category gating*

A flat `subKeywords` dictionary maps sub-category names to their trigger words. Crucially, the lookup is **gated by the primary category** — `subKeywords["Swimwear"]` is only evaluated when the primary is `Apparel`, preventing a food product from being classified as `"Swimwear"` because it mentions `"beach flavour"`.

```
Primary = Apparel
Input contains "winter" → matches "Winter Wear" keywords → Sub = "Winter Wear"
```

---

### Stage 3 — Sustainability Filter Detection (`detectSustainability`)

**Design principle:** *Multi-label, single-pass scan with early exit*

Each of the 9 sustainability filters holds a `keywords[]` array. The scan iterates every filter, and as soon as **one** of its keywords matches, the filter is added to the result set and the inner loop breaks (`break` after first match per filter). This ensures no duplicate entries and O(F × K) time complexity where F = 9 filters and K = avg keyword count.

```
Input: "100% recycled ocean plastics with PFC-free water repellent"
        ↓
is_recycled   → "recycled" ✓ → added, break inner loop
plastic_free  → "plastic-free" not present, "ocean plastic" not present → skip
water_conscious → "pfc-free" ✓ → added, break inner loop
vegan_certified → no match → skip
```

---

### Stage 4 — SEO Tag Generation (`generateSEOTags`)

**Design principle:** *Set union of three tag pools, clamped to 5–10*

The tag set is built by unioning three independent pools:

| Pool | Source | Example |
|---|---|---|
| **Structural** | Primary category + sub-category names | `"Apparel"`, `"Outerwear"` |
| **Sustainability** | Labels from Stage 3 + implied tags | `"Recycled Material"` → also adds `"Eco Friendly"` |
| **Trait keywords** | 25+ trigger words mapped to marketing tags | `"winter"` → `"Winter 2025"` |

A `Set<string>` prevents duplicates across pools. If the result has fewer than 5 tags, a predefined `extras[]` array pads it. The final array is sliced to a maximum of 10.

---

### Stage 5 — Department Inference (`detectDepartment`)

**Design principle:** *Pronoun and gender-signal detection, category-conditional*

Department inference only runs for `Apparel` (other categories return their fixed department string like `"Technology"`). It scans for signals: `women`, `female`, `girl` → `"Women's"`, then `men`, `male`, `boy`, `his` → `"Men's"`, then `kid`, `child`, `baby` → `"Kids'"`. If no signal is found, it defaults to `"Unisex"`.

---

### Extending to a Real LLM

To replace this rule engine with a real AI call (e.g. OpenAI GPT-4o), the `runAIEngine` function signature stays identical — only its internals change:

```typescript
// Current: pure local logic
export function runAIEngine(input: string): AIResult { ... }

// Future: async LLM call
export async function runAIEngine(input: string): Promise<AIResult> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: input },
    ],
    response_format: { type: "json_object" },
  });
  return JSON.parse(response.choices[0].message.content) as AIResult;
}
```

The `SYSTEM_PROMPT` would instruct the model to return a JSON object matching the `AIResult` interface, with the predefined category list injected as a constraint.

---

## Project Structure

```
/
├── README.md                     ← You are here
├── package.json
├── vite.config.ts
├── postcss.config.mjs
└── src/
    ├── app/
    │   ├── App.tsx               Root component — full UI + state management
    │   └── components/
    │       ├── aiEngine.ts       Core AI logic (pure TS, no external deps)
    │       └── ui/               Radix UI + shadcn component library
    │           ├── button.tsx
    │           ├── badge.tsx
    │           ├── card.tsx
    │           └── ...           (full shadcn suite)
    ├── imports/
    │   ├── Body.tsx              Original Figma frame export (design reference)
    │   └── svg-66aqargz21.ts     SVG path constants
    └── styles/
        ├── fonts.css             @import Google Fonts
        ├── index.css             Tailwind base + global styles
        ├── tailwind.css          Tailwind v4 entry
        └── theme.css             CSS custom property tokens
```

---

## Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **pnpm** 8 or higher (`npm install -g pnpm`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/ai-category-tag-generator.git
cd ai-category-tag-generator

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
pnpm build
# Output goes to /dist — deploy to any static host (Vercel, Netlify, GitHub Pages)
```

### No Environment Variables Required

This project runs entirely client-side. There are no `.env` files needed for the default rule-based engine.

> If you upgrade to a real LLM backend (see [Extending to a Real LLM](#stage-5--department-inference-detectdepartment)), add your key to `.env.local`:
> ```
> VITE_OPENAI_API_KEY=sk-...
> ```

---

## How to Extend

### Add a New Primary Category

Open `src/app/components/aiEngine.ts` and append an entry to the `CATEGORIES` array:

```typescript
{
  primary: "Stationery",
  department: "Office",
  subCategories: ["Notebooks", "Pens & Pencils", "Art Supplies", "Planners"],
  keywords: ["notebook", "pen", "pencil", "stationery", "journal", "planner", "highlighter", "marker"],
},
```

### Add a New Sustainability Filter

Append to the `SUSTAINABILITY_FILTERS` array:

```typescript
{
  key: "solar_powered",
  label: "Solar Powered",
  color: "yellow",
  keywords: ["solar", "solar-powered", "solar energy", "photovoltaic"],
},
```

Then add its icon to `getSustainabilityIcon()` in `App.tsx`:

```typescript
if (key === "solar_powered") return <SunIcon />;
```

### Add Sub-Category Keywords

In `detectSubCategory()`, add your new sub-category name as a key:

```typescript
"Notebooks": ["lined notebook", "dot grid", "spiral", "hardcover journal"],
```

---

## JSON Output Schema

Every successful run produces a structured JSON object conforming to this schema (version `2.1.0`):

```json
{
  "id": "prod_82910x",
  "timestamp": "2025-03-12T10:15:30Z",
  "schema_version": "2.1.0",
  "classification": {
    "primary_category": "Apparel",
    "sub_category": "Outerwear",
    "department": "Men's"
  },
  "seo_tags": [
    "Apparel",
    "Outerwear",
    "Recycled Material",
    "Eco Friendly",
    "Water Conscious",
    "Sustainable Fashion",
    "Winter 2025",
    "Certified Materials"
  ],
  "sustainability_filters": {
    "is_recycled": true,
    "water_conscious": true,
    "vegan_certified": true
  },
  "db_sync_status": {
    "synced": true,
    "target_table": "ecom_products_v2",
    "last_modified_by": "AI_Generator_System"
  }
}
```

This schema is designed to map directly to a Postgres `JSONB` column or a flat relational table with one row per product.

---

## Roadmap

- [ ] **Real LLM integration** — Plug in OpenAI GPT-4o or Google Gemini for higher accuracy
- [ ] **Batch CSV upload** — Process hundreds of products in one go
- [ ] **Supabase persistence** — Save and query categorization history per user session
- [ ] **Confidence scoring** — Show a percentage confidence for the chosen primary category
- [ ] **Multi-language support** — Detect and process descriptions in Spanish, French, German
- [ ] **Export to CSV / XLSX** — Download results as a spreadsheet
- [ ] **Custom category editor** — UI for non-developers to add/remove categories without touching code


