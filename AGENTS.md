# 🤖 agents.md — Project Agent Instructions
**Project:** Epilogue'26 CTF Chain
**Maintained by:** Project Lead
**Purpose:** All AI agents working on this project MUST read this file first before doing anything.

---

## 🔴 FIRST THING TO DO — Read These Files Before Any Work

When you start any task on this project, your very first step is to locate and read the following files from the project folder:

```
CTF_Chain_Architecture.md   — System design, step flow, tech stack, security decisions
CTF_Content_Copy.md         — All page copy, hints, API responses, embedded messages
design.md                   — Visual theme, design tokens, component patterns, Stitch prototype notes
```

**Do not begin writing code, content, or design until you have read all three.**
If any of these files are missing or not yet created, ask the user before proceeding.

---

## 📁 Project File Reference

| File | What It Contains | When to Read It |
|---|---|---|
| `CTF_Chain_Architecture.md` | Full system architecture — steps 1–6, tech stack, API routes, JWT logic, steganography method, rate limiting, deployment plan | Any task involving backend, API routes, auth logic, or step flow |
| `CTF_Content_Copy.md` | All copy for every page, endpoint, hidden element, error state, cookie value, extracted stego message | Any task involving UI text, hints, API responses, or page content |
| `design.md` | Visual theme, color tokens, typography, component patterns, layout rules, Stitch prototype references | Any task involving UI, frontend components, styling, or layout |

---

## ⚙️ Project Overview (Quick Summary)

- **What it is:** A 6-step browser-based CTF chain tied to the Epilogue'26 music festival
- **Stack:** Next.js (App Router), React, serverless API routes, Vercel deployment
- **No database** — state is carried via JWTs, cookies, and hardcoded server-side constants
- **Rate limiting:** Upstash Redis + `@upstash/ratelimit` on `/api/login` and `/api/vault`
- **Final step:** CyberChef-based LSB steganography + XOR brute force — fully in-browser, no install
- **Flag format:** `Epilogue{}`
- **Tone:** Mysterious, cold, slightly ominous — like an intercepted system transmission

---

## 📐 Architecture Rules (Never Violate These)

1. **No database** — never introduce a DB for game state. Cookies + JWTs + hardcoded constants only.
2. **Stateless API routes** — every route must be a pure function of the incoming request.
3. **Step order is linear** — Steps 1 → 2 → 3 → 4 → 5 → 6. No skipping, no branching.
4. **All hints are "in-character"** — hints are delivered as system messages, cookie values, API responses, hidden HTML. Never as explicit tutorial text.
5. **Step 6 is 100% browser-based** — no Linux, no terminal tools. CyberChef only.
6. **Rate limit `/api/login` and `/api/vault`** — 5 attempts / 60 seconds per IP via Upstash.
7. **Flag format is always** `Epilogue{...}` — do not change this.

---

## 🎨 Design Rules (Always Follow)

> Full details in `design.md` — read that file for specifics. These are the non-negotiables.

- Background: `#0a0a0a` (near black)
- Primary accent: `#00FF41` (neon green)
- Card surfaces: `#111111` to `#1a1a1a`
- Text: white body, green for labels/tags/highlights
- Neon glow effects on headings, borders, and key UI elements
- Typography: bold uppercase headings, clean sans-serif body
- Monospace font for terminal/system text elements
- No light mode. No other accent colors unless specified in `design.md`.

---

## ✍️ Content Rules (Always Follow)

> Full copy in `CTF_Content_Copy.md` — never invent copy from scratch.

- Always pull copy **directly from `CTF_Content_Copy.md`** — do not paraphrase or rewrite
- Every hint must appear **exactly as written** in the content copy — hints are precisely worded puzzles
- Hidden HTML section on landing page uses `display:none` — not `visibility:hidden`, not `opacity:0`
- Cookie name: `x-op-token`, value: `dW5sb2NrLXZhdWx0LTl4` (Base64 for `unlock-vault-9x`)
- The `ε` (epsilon) sign-off is the system's identity marker — use it consistently in system messages
- Submission form link placeholder: `https://forms.google.com/[PLACEHOLDER-LINK]`

---

## 🗂️ Step-by-Step Chain (Quick Reference)

| Step | Page / Endpoint | What Happens | Key Technical Element |
|---|---|---|---|
| 1 | `/` | Hidden HTML section discovered via DevTools | `display:none` section in DOM |
| 2 | `/robots.txt` | `/portal-x7-admin` path found | `app/robots.ts` with decoy paths |
| 3 | `/portal-x7-admin` | XOR login logic reversed from `login-logic.js` | Public unminified JS file |
| 4 | `/dashboard` → `/admin-panel` | JWT `alg:none` tampering for role escalation | Intentionally vulnerable JWT validation |
| 5 | `/api/status` → `/api/vault` | Hidden endpoint found via Network tab, POST with decoded cookie | GET returns instructions, POST requires key |
| 6 | `final-stego.png` | LSB extraction + XOR brute force via CyberChef | Image in `/public/images/` |

---

## 🚫 What Agents Must Never Do

- Never add a database or persistent store (except Upstash for rate limiting only)
- Never change the flag format away from `Epilogue{}`
- Never make Step 6 require any tool installation or terminal usage
- Never rewrite hints — copy them exactly from `CTF_Content_Copy.md`
- Never expose the vault endpoint path (`/api/vault`) anywhere in frontend source code or comments
- Never skip reading the three core files before starting work
- Never add a light mode or change the color palette without updating `design.md` first

---

## 📝 When You Update Something

If you make a decision that changes architecture, copy, or design:
1. Update the relevant MD file immediately
2. Note the change at the top of that file under a `## Changelog` section
3. If the change affects hints or step flow — flag it to the project lead before implementing

---

*This file is the entry point for all agents. When in doubt, re-read the three core files and ask.*