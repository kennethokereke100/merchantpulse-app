<div align="center">

# MerchantPulse

### Find out what’s holding your store back

**Free · Read-only Shopify access · No account required**

AI-powered merchant health checks: connect your store, get a clear score, and a **prioritized 3-step plan**—not another dashboard.

[![Status](https://img.shields.io/badge/status-in%20development-FFB800?style=for-the-badge)]()
[![License](https://img.shields.io/badge/license-MIT-22C55E?style=for-the-badge)](https://opensource.org/licenses/MIT)

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Claude](https://img.shields.io/badge/Claude%20AI-D4A574?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.anthropic.com/)
[![Shopify](https://img.shields.io/badge/Shopify%20API-95BF47?style=for-the-badge&logo=shopify&logoColor=white)](https://shopify.dev/)

<br />

</div>

---

## 📌 Overview

MerchantPulse helps Shopify merchants answer one question with confidence: **what should I fix first?** Merchants connect via **Shopify OAuth**. The app pulls **real store signals**—revenue, conversion, abandoned carts, AOV, top products—and **Claude** turns that into a **personalized health score** plus a **short, prioritized action plan**.

Built in **one week** as part of a **Shopify APM program application**.

---

## 🤝 The Problem

Running a Shopify store rarely fails for lack of charts. It fails because **noise drowns out the next move**: a dip in conversion, carts stalling at checkout, AOV drifting, hero products carrying too much of the revenue weight. Founders check analytics on their phone between tasks and still walk away asking, *“Okay—but what do I actually do on Monday?”*

MerchantPulse exists for that moment: **one clear read on health** and **three concrete steps**, grounded in store data—not a generic blog checklist.

---

## 🧠 How It Works

```text
(1) Enter store URL
        ↓
(2) Shopify OAuth — read-only
        ↓
(3) Pull live metrics via Admin REST API
        ↓
(4) Claude analyzes signals → health score + reasoning
        ↓
(5) Prioritized 3-step action plan — ready to execute
```

| Step | What happens |
|:---:|:---|
| **1** | **Connect** — Merchant starts from the landing experience and enters their store URL. |
| **2** | **Authorize (read-only)** — Shopify OAuth grants **read-only** Admin API access; nothing in the store is modified. |
| **3** | **Ingest** — The app pulls operational metrics from the **Shopify Admin REST API** (e.g. revenue, conversion proxies, abandonment signals, AOV, product concentration). |
| **4** | **Analyze** — **Claude** (`claude-sonnet-4-20250514`) synthesizes patterns, risks, and opportunities from the fetched data—not from a canned template library. |
| **5** | **Deliver** — The merchant receives a **health score** and a **prioritized 3-step action plan** they can act on immediately. |

> **Privacy & trust:** Read-only scopes, transparent OAuth, **no separate MerchantPulse account**—the **OAuth gate is the only gate**.

---

## 🗺️ Screen Flow

```text
Landing
   → Enter Store URL
      → Shopify OAuth
         → Connected
            → Analyzing
               → Health Score Report
                  → Action Plan (3 prioritized steps)
```

---

## 🧭 Product Decisions

| Decision | Rationale |
|:---|:---|
| **Free, no paywall** | Removes friction for merchants who need signal most—especially early-stage operators without tooling budget. |
| **Read-only Shopify access** | Builds trust; the app **never** changes catalog, theme, or orders. |
| **No account creation** | OAuth is the only gate—**zero extra steps** between curiosity and insight. |
| **One action plan, not a dashboard** | Merchants need **clarity**, not another grid of widgets to babysit. |
| **Mobile-first UI** | Most store owners **check performance on their phone**; the experience should feel native there first. |
| **Claude as the analysis layer** | Recommendations stay **contextual and personalized**, not generic “best practice” blurbs. |

---

## 🛠️ Tech Stack

| Layer | Choice |
|:---|:---|
| **Framework** | Next.js **App Router** + **TypeScript** |
| **Styling** | **Tailwind CSS** |
| **AI** | **Claude API** (`claude-sonnet-4-20250514`) |
| **Commerce** | **Shopify OAuth 2.0** + **Shopify Admin REST API** |
| **Hosting** | **Vercel** |

---

## 💻 Local Development

**Prerequisites:** Node.js **20+** and npm (or pnpm / yarn).

```bash
# Clone and install
git clone https://github.com/kennethokereke100/merchantpulse-app.git
cd merchantpulse-app
npm install

# Environment (see below)
cp .env.example .env

# Run App Router dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Production-style check
npm run build
npm start

# Lint
npm run lint
```

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and set values from the **Shopify Partner Dashboard** (Custom app) and **Anthropic Console**.

```env
# App base URL (OAuth redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Shopify OAuth
SHOPIFY_API_KEY=
SHOPIFY_API_SECRET=
SHOPIFY_SCOPES=read_products,read_orders,read_customers

# Claude
ANTHROPIC_API_KEY=
CLAUDE_MODEL=claude-sonnet-4-20250514

# Sessions / OAuth state
SESSION_SECRET=
```

> **Never commit `.env`.** Rotate keys if they’re ever exposed.

---

## 💡 Why I Built This

I’m a Product Manager and full-stack developer who wanted to **sit closer to the merchant problem space**—not just ship interfaces, but understand **what “good help” feels like** when someone is juggling ads, fulfillment, and cash flow.

Most analytics products **stop at visualization**. MerchantPulse is a bet on **decision quality**: turning store reality into **one score** and **three next steps** a busy operator can execute without another login, another subscription, or another tab they’ll abandon.

---

## ✅ Project Status

- [x] Product narrative & positioning locked
- [x] Next.js App Router + TypeScript + Tailwind baseline
- [ ] Shopify OAuth (read-only) end-to-end
- [ ] Admin REST data ingestion (revenue, conversion signals, carts, AOV, top products)
- [ ] Claude analysis pipeline (health score + 3-step plan)
- [ ] Mobile-first report & action plan UI
- [ ] Vercel deployment + production env hardening

---

<div align="center">

---

**Built by [Kenneth Okereke](https://github.com/kennethokereke100)** · [GitHub @kennethokereke100](https://github.com/kennethokereke100)

*9 years across product design and full-stack development · Previously Walmart, CVS Health, Prudential, Equitable · Full-stack AI developer at Tactical Data Group*

---

</div>
