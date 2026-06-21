# 🚩 Browser-Based CTF Chain — System Architecture Document

**Version:** 1.2 (Updated — Step 6 revised: LSB steganography replaced with double-encoded API response)
**Status:** Design Complete — Ready for Implementation
**Purpose:** Single source of truth for the project's design, flow, technical decisions, and success criteria.

---

## Changelog

| Date | Version | Change |
|---|---|---|
| 2026-06-21 | 1.2 | **Step 6 overhauled.** Removed LSB steganography + XOR brute force. Replaced with a double-encoded flag payload (Hex → then Base64) delivered directly in the `/api/vault` POST success response. Players decode using CyberChef: `From Base64` → `From Hex`. No image download or stego tools required. Simpler, more beginner-friendly, fully self-contained in the API response. |
| — | 1.1 | Step 6 revised to CyberChef-based LSB approach (superseded by v1.2) |

---

## 1. Overview

This project is a **5-stage (6-step) browser-based Capture The Flag (CTF) chain**, where each flag/discovery hints toward the next stage. The entire experience runs **100% in a web browser** — Steps 1–5 use standard DevTools (Elements, Console, Network, Application tabs), and Step 6 uses **CyberChef**, a free browser-based tool requiring no installation.

The chain is built on **Next.js** (App Router), combining a React frontend with serverless API routes acting as the backend — **no database required**. State is handled entirely through JWTs, cookies, and hardcoded server-side constants, making the system **stateless and naturally multiplayer-safe** (each player's session is isolated via their own browser cookies).

**Skill categories covered:**
- Web reconnaissance (source inspection, sitemap/robots.txt)
- Client-side reverse engineering (XOR-obfuscated login logic)
- Authentication bypass (JWT `alg:none` tampering)
- API/network traffic analysis (hidden endpoint discovery)
- Encoding recognition & decoding (Hex + Base64 via CyberChef)

---

## 2. Goals & Objectives

| Goal | Description |
|---|---|
| **Educational progression** | Each step teaches a distinct, real-world recon/exploitation technique — no repeated skills |
| **Pure browser experience** | All 6 steps require nothing but a browser — DevTools for Steps 1–5, CyberChef (browser-based, no install) for Step 6 |
| **No backend infrastructure overhead** | No database, no persistent server — fully deployable as Next.js serverless functions on Vercel |
| **Multiplayer-ready by default** | Stateless JWT/cookie-based logic allows unlimited concurrent players with zero conflict |
| **Smooth difficulty curve** | Escalates from Easy (Step 1) → Intermediate (Steps 3–5) → Moderate-Hard (Step 6), no sudden spikes |
| **Self-contained hint design** | Every transition hint is delivered "in character" (system text, cookies, comments) rather than as an explicit tutorial instruction |

---

## 3. Target Audience & Difficulty

- **Audience:** Intermediate-level CTF learners/students with basic familiarity with browser DevTools
- **Assumed prerequisite knowledge:** HTML/JS basics, what a cookie/JWT is
- **Overall difficulty rating:** 🟡 Intermediate — no advanced exploit-dev skill required; everything is well-documented, well-known technique territory

---

## 4. System Architecture

### 4.1 High-Level Components

```
┌─────────────────────────────────────────────┐
│              Next.js Application              │
│                                               │
│  ┌─────────────┐      ┌────────────────────┐ │
│  │  Frontend    │      │   API Routes        │ │
│  │  (App Router │ <──> │   (Serverless        │ │
│  │   Pages)     │      │   Functions)         │ │
│  └─────────────┘      └────────────────────┘ │
│         │                       │             │
│         ▼                       ▼             │
│  Static Assets (/public)   Stateless Logic    │
│  - login-logic.js (XOR)    - JWT issue/verify │
│  - stego image             - Cookie set/read  │
│  - robots.ts / sitemap.ts  - Hardcoded secrets│
└─────────────────────────────────────────────┘
                      │
                      ▼
              Player's Browser
       (Cookies, LocalStorage, DevTools, CyberChef)
```

### 4.2 No Database — State Lives In:
- **JWTs** (signed/tampered tokens carry role/identity state)
- **Cookies** (set after admin login; carries the encoded hint for Step 5)
- **Hardcoded server-side constants** (`.env` values: credentials, JWT handling rules, expected POST values)
- **Static files** (`/public` folder: JS logic file, stego image)

### 4.3 Multiplayer Model
Each player's browser holds its own independent cookies/JWT — there is **no shared "current user" state on the server**. Every API route is a **pure function of the incoming request** (decode token → validate → respond). This means:
- Unlimited concurrent players, no race conditions
- Vercel serverless functions scale automatically per request
- **Caveat:** Since the chain itself is identical for everyone (same credentials, same secret, same image), players *could* share answers with each other. Acceptable for a practice/learning environment; would require per-player randomization (and likely a lightweight KV store) to fully prevent.

---

## 5. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | Next.js (App Router) | Combines frontend + backend in one project |
| **Frontend** | React (via Next.js pages) | Challenge pages, admin dashboard UI |
| **Backend** | Next.js API Routes (`app/api/*`) | Serverless functions — login, JWT issuance/validation, hidden vault endpoint |
| **Auth/State** | JWT (JSON Web Tokens) | Issued on login; intentionally vulnerable to `alg:none` tampering |
| **Static Assets** | `/public` folder | Unminified login-logic JS, stego image |
| **SEO Meta Files** | `app/robots.ts`, `app/sitemap.ts` | Next.js native dynamic generation |
| **Hosting** | Vercel | Zero-config deploy, automatic serverless scaling |
| **Rate Limiting** | Upstash Redis + `@upstash/ratelimit` | Lightweight shared counter store (not a traditional DB) — protects `/api/login` and `/api/vault` from brute-force/guessing attempts |
| **Forensics Tool (player-side)** | CyberChef (browser-based) | Used in Step 6; player applies "Extract LSB" + XOR decode operations entirely in-browser — no installation required |
| **Submission** | Google Form | Final flag collection point |

---

## 6. Project Structure

```
ctf-chain/
├── app/
│   ├── page.tsx                      # Landing page (Step 1: hidden section)
│   ├── robots.ts                     # Dynamic robots.txt
│   ├── sitemap.ts                    # Dynamic sitemap.xml
│   ├── portal-x7-admin/
│   │   └── page.tsx                  # Admin login page (Step 3)
│   ├── dashboard/
│   │   └── page.tsx                  # Post-login dashboard (Step 3→4 bridge)
│   ├── admin-panel/
│   │   └── page.tsx                  # Admin-only view (Step 4 destination)
│   └── api/
│       ├── login/route.ts            # Validates creds, issues JWT
│       ├── status/route.ts           # Decorative endpoint (Step 5 hint carrier)
│       └── vault/route.ts            # Hidden endpoint (Step 5 destination)
├── middleware.ts                     # Rate limiting for /api/login and /api/vault
├── public/
│   ├── js/
│   │   └── login-logic.js            # XOR-obfuscated credential check (unminified)
│   └── images/
│       └── final-stego.png           # LSB-embedded image (Step 6)
└── package.json
```

---

## 7. Core User Flow (Step-by-Step)

### **Step 1 — Hidden Section Discovery** 🔍
1. Player loads the landing page.
2. A section is hidden via CSS (e.g., `display:none`) but present in raw HTML.
3. Player views page source / inspects DOM and reads the hidden content.
4. **Hint delivered:** *"Search engines know more than they show — check what they're told to skip."*
5. **Leads to:** Step 2 (robots.txt / sitemap.xml)

### **Step 2 — Sitemap/Robots Recon** 🗺️
1. Player checks `/robots.txt` and `/sitemap.xml` (Next.js-generated via `app/robots.ts` / `app/sitemap.ts`).
2. Finds a `Disallow` entry pointing to an unlisted path: `/portal-x7-admin`.
3. **Leads to:** Step 3 (Admin login page)

### **Step 3 — Login Logic Reverse Engineering** 🧠
1. Player visits `/portal-x7-admin`, sees a login form.
2. Page source references `<script src="/js/login-logic.js">` — served as a **static public asset**, fully unminified and readable.
3. The credential check is **XOR-obfuscated**:
   - A hidden key (innocuously named variable) is stored in the file.
   - The "correct" password is stored as a pre-XOR'd array of values, not as a plain string.
   - Player must trace the logic — either reasoning it out manually, or pasting the check function into the browser console and testing inputs directly.
4. **Credentials:** `ax9vortex` / `Qm7zRk2Lp!` (random, non-guessable values the XOR logic resolves to — the ONLY way to obtain them is by reading and reasoning through the obfuscated logic, not by guessing common combos).
5. On success, the player receives a **normal-user JWT** (role: `user`), stored in a cookie.
6. **Leads to:** Step 4 (JWT tampering)

### **Step 4 — JWT Privilege Escalation** 🔑
1. Player decodes their JWT (manually or via jwt.io) and sees `{ "role": "user" }` in the payload.
2. Player crafts a tampered token:
   - Sets header `"alg"` to `"none"`
   - Changes payload `"role"` to `"admin"`
   - Removes/empties the signature segment
3. Server (intentionally vulnerably) accepts the unsigned token as valid.
4. Player is granted access to `/admin-panel`.
5. On success, the server sets a **new cookie** containing a Base64-encoded message.
6. **Hint delivered (via decorative `/api/status` call made by the admin panel):** subtly references the existence of `/api/vault` for "protected resources."
7. **Leads to:** Step 5 (Hidden endpoint)

### **Step 5 — Hidden API Endpoint Interaction** 📡
1. Player opens DevTools → Network tab while browsing the admin panel.
2. Observes the admin panel calling `/api/status` in the background (a harmless decorative widget, e.g., "system uptime").
3. The response (or an embedded comment within it) hints at `/api/vault` as the real protected resource.
4. Player decodes the cookie value set in Step 4 (Base64 → plaintext).
5. Player sends a **POST request** to `/api/vault` with the decoded value in the request body.
6. Server validates the value → responds with a JSON payload containing a **Google Drive share link** (set to "Anyone with the link can view") pointing to the stego image, plus accompanying hint text.
7. **Leads to:** Step 6 (Steganography)

### **Step 6 — Encoding Decryption** 🔓
1. The `/api/vault` POST success response contains a `payload` field — a string of double-encoded data.
2. **Hint delivered (in the vault response):** *"The response has been encoded for transmission. Strip the outer layer first, then the inner."*
3. Player opens **CyberChef** (`gchq.github.io/CyberChef`) in their browser — no installation required.
4. Player pastes the `payload` string into the CyberChef Input box.
5. Player applies two operations in sequence:
   - **Step 1:** `From Base64` → decodes the outer layer, revealing a Hex string.
   - **Step 2:** `From Hex` → decodes the inner layer, revealing the final plaintext message.
6. Decoded message reveals:
   - The **final flag** (`Epilogue{...}`)
   - A **Google Form link** for submission
7. Player submits the flag via the form. 🏁 **Chain complete.**

---

## 8. Hint Reference Table

| Transition | Hint Delivery Mechanism | Hint Content (paraphrased) |
|---|---|---|
| 1 → 2 | Revealed hidden section text | *"Check what's hidden from search engines"* |
| 2 → 3 | `robots.txt` disallow entry | Path to `/portal-x7-admin` |
| 3 → 4 | Dashboard message after normal login | *"Access level is checked, not your identity"* |
| 4 → 5 | Cookie set post-admin-login + `/api/status` response | Decoded cookie value + mention of `/api/vault` |
| 5 → 6 | `payload` field in vault POST success response | *"Strip the outer layer first, then the inner"* → CyberChef: From Base64 → From Hex |
| 6 → 🏁 | Decoded CyberChef output | Final flag + Google Form link |

---

## 9. Security Design Notes (Intentional Vulnerabilities)

| Step | Vulnerability Type | Real-World Equivalent |
|---|---|---|
| 1 | Sensitive data hidden via CSS only (not actually removed from DOM) | Common front-end "security through obscurity" mistake |
| 2 | Sensitive paths disclosed via `robots.txt` | Frequent real-world misconfiguration |
| 3 | Weak/hardcoded credentials, reversible client-side obfuscation | Classic insecure authentication |
| 4 | JWT `alg:none` acceptance | Real, well-documented JWT library vulnerability class |
| 5 | Sensitive endpoint not access-controlled beyond JWT role, discoverable via traffic analysis | Broken access control / security through obscurity |
| 6 | Sensitive data delivered as double-encoded payload (Hex → Base64) | Common obfuscation pattern used in phishing payloads, encoded C2 traffic, and API data hiding |

---

## 9.5 Rate Limiting Design

To prevent brute-forcing of guessable inputs, rate limiting is applied to the two endpoints that accept player-submitted credentials/values:

| Endpoint | Limit | Reason |
|---|---|---|
| `/api/login` | e.g., 5 attempts / 60 seconds per IP | Prevents brute-forcing the admin password instead of solving the XOR puzzle |
| `/api/vault` | e.g., 5 attempts / 60 seconds per IP | Prevents guessing the decoded cookie value via repeated POST spam |

**Implementation:** Upstash Redis (free-tier, transient counter store — not used for any game-state persistence) combined with the `@upstash/ratelimit` package. The limiter is keyed by player IP (via the `x-forwarded-for` header) and can be applied either directly inside each route handler or centrally via `middleware.ts` matching both paths. Requests exceeding the limit receive a `429 Too Many Requests` response.

---

## 10. Deployment Plan

1. Initialize project: `create-next-app` with App Router.
2. Store all secrets (JWT handling flags, credential values, vault validation value) in `.env.local` / Vercel environment variables.
3. **Prepare the double-encoded flag payload:** Take the final plaintext message (flag + Google Form link), encode it as Hex, then Base64-encode the resulting Hex string. Store this encoded string as a constant in `/api/vault/route.ts`.
4. Place `login-logic.js` in `/public/js/`.
5. Verify `app/robots.ts` and `app/sitemap.ts` output correctly at `/robots.txt` and `/sitemap.xml`.
6. Deploy to **Vercel** (`vercel deploy`) — API routes automatically become serverless functions.
7. Pre-test the full chain end-to-end, including a **CyberChef verification**: confirm that pasting the `payload` value into CyberChef and applying `From Base64` → `From Hex` in sequence correctly recovers the final flag before launch.

---

## 11. Success Criteria

| Criteria | Definition of Done |
|---|---|
| **Functional completeness** | All 6 steps are solvable in sequence with no broken links or dead ends |
| **No unintended shortcuts** | Each step requires its intended technique (e.g., login logic isn't guessable without reading the JS) |
| **Hint clarity without over-explaining** | Players who pay attention can self-discover next steps without needing external help |
| **Stable under concurrent load** | Multiple players can complete the chain simultaneously without interference |
| **Verified crackability** | The JWT tampering path and the CyberChef `From Base64` → `From Hex` decoding recipe are all confirmed working end-to-end before launch |
| **Clean finish** | Final flag + Google Form submission flow works reliably |

---

## 12. Appendix — Key Values Reference

| Item | Value |
|---|---|
| Admin username | `ax9vortex` |
| Admin password | `Qm7zRk2Lp!` |
| Login obfuscation method | XOR cipher with hidden key (in `login-logic.js`) |
| JWT vulnerability | `alg: none` acceptance |
| Hidden admin login path | `/portal-x7-admin` |
| Hidden vault endpoint | `/api/vault` (discovered via Network tab, not brute-forced) |
| Decorative hint-carrying endpoint | `/api/status` |
| Flag delivery method | Double-encoded `payload` field in `/api/vault` POST success JSON response |
| Encoding method | Plaintext → Hex → Base64 (encode in this order) |
| Decoding method (player) | CyberChef: `From Base64` → `From Hex` (two operations, no install) |
| Hint for Step 6 | *"The response has been encoded for transmission. Strip the outer layer first, then the inner."* |
| Rate-limited endpoints | `/api/login`, `/api/vault` (via Upstash Redis + `@upstash/ratelimit`) |
| Final flag delivery | Decoded CyberChef output — plaintext flag + Google Form link |

---

*End of document. This file should be treated as the canonical design reference for the project — update it if any decisions change during implementation.*
