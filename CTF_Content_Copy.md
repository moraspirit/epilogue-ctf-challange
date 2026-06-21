# 📄 CTF Chain — Full Content Copy
**Version:** 1.1
**Status:** Ready for implementation
**Note:** Theme/visual design TBD — will be added to `design.md` after Stitch prototypes. Flag format: `Epilogue{}`. Tone: Mysterious.

---

## Changelog

| Date | Version | Change |
|---|---|---|
| 2026-06-21 | 1.1 | **Step 6 overhauled.** Vault POST success response updated: removed Google Drive image link and steganography hint. Added `payload` field containing the double-encoded flag (Hex → Base64). Added encoding hint: *"The response has been encoded for transmission. Strip the outer layer first, then the inner."* Step 6 section rewritten to reflect CyberChef decoding challenge (From Base64 → From Hex). Quick reference updated accordingly. |

---

## PAGE 1 — Landing Page (`/`)

### Browser Tab Title
```
EPILOGUE SYSTEM // ACCESS TERMINAL
```

### Navbar
```
Left logo text:   [ EPILOGUE ]
Nav links:        ABOUT   RULES   CONTACT
```

### Hero Section (Above the Fold — Visible to Everyone)
```
HEADLINE:
  You weren't supposed to find this.

SUBHEADLINE:
  Someone left a door open inside the EPILOGUE system.
  Behind it: a flag, a secret, and a pair of tickets to [EVENT NAME] waiting for whoever is clever enough to claim them.

BODY TEXT:
  This is not a game with instructions.
  This is not a tutorial.
  If you need to be told where to start — you're already lost.

  The system has cracks. Find them.
  The flag is real. The tickets are real.
  The only question is whether you are.

CTA BUTTON:
  [ ENTER THE SYSTEM ]
  (links to /portal-x7-admin — but this button is a decoy / disabled or leads to a dead-end 403 page)

SMALL TEXT BELOW BUTTON:
  Authorised personnel only. All access attempts are logged.
```

### Rules Section (Visible, Below Hero)
```
SECTION TITLE:
  DIRECTIVES

RULE 1:
  No automated scanners. No brute-force tools. Intelligence only.

RULE 2:
  One flag exists. First valid submission wins.

RULE 3:
  The path is linear. Each discovery leads to the next.

RULE 4:
  If something looks like a dead end — look closer.

FOOTER NOTE UNDER RULES:
  The system does not forgive impatience.
```

### Footer
```
© EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.
```

---

### ⚠️ HIDDEN SECTION (Inside HTML, `display:none` — invisible on screen, visible in page source / DevTools)

```html
<!-- You're already looking where most people don't. That's a good sign. -->
<section id="transmission-log" style="display:none;">
  <p>TRANSMISSION // INTERCEPTED</p>
  <p>
    Search engines are obedient. They go where they're told — and they stay away from where they're not.
    Find what this system has tried to hide from them.
  </p>
  <p>— ε</p>
</section>
```

---
---

## PAGE 2 — robots.txt & sitemap.xml (No UI — Technical Files Only)

### `/robots.txt` Output
```
User-agent: *
Disallow: /internal-logs
Disallow: /portal-x7-admin
Disallow: /archive-backup
Disallow: /system-health

Sitemap: https://[your-domain]/sitemap.xml
```

> **Implementation note:** `/internal-logs`, `/archive-backup`, `/system-health` are decoy paths — they can return a styled 404 or a dead-end page with flavor text like *"Nothing to see here. Move along."* Only `/portal-x7-admin` leads forward.

### `/sitemap.xml` Output
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.99">
  <url>
    <loc>https://[your-domain]/</loc>
    <lastmod>[BUILD DATE]</lastmod>
  </url>
</urlset>
```

> **Implementation note:** Sitemap intentionally lists only the landing page — the hidden paths are excluded, reinforcing that they are deliberately concealed.

---
---

## PAGE 3 — Admin Login Page (`/portal-x7-admin`)

### Browser Tab Title
```
EPILOGUE // RESTRICTED ACCESS
```

### Page Header
```
SYSTEM DESIGNATION:
  PORTAL-X7

ACCESS LEVEL:
  RESTRICTED

HEADLINE:
  Identify yourself.

SUBHEADLINE:
  This terminal is not for visitors.
  If you found this path — you already know more than you were supposed to.
  Credentials are required to proceed.
```

### Login Form
```
LABEL 1:    OPERATOR ID
PLACEHOLDER: ax9vortex

LABEL 2:    ACCESS CODE
PLACEHOLDER: ••••••••••

BUTTON:     [ AUTHENTICATE ]

SMALL TEXT BELOW FORM:
  All authentication attempts are recorded and timestamped.
  Unauthorised access will be reported to system administrators.
```

### Error Message (Wrong Credentials)
```
AUTHENTICATION FAILED.
The system does not recognise you — yet.
The answer is closer than you think. Look at what the page is already running.
```

> **Implementation note:** This error message is a deliberate, slightly clearer nudge — it hints the player should look at page source/scripts, pointing toward `login-logic.js`.

### Decoy Link / Flavor Text (Optional — Below Form)
```
SMALL ITALIC TEXT:
  Forgot your credentials? Contact your system administrator.
  [ No contact information available ]
```

---
---

## PAGE 4A — User Dashboard (`/dashboard`) — Post Normal Login

### Browser Tab Title
```
EPILOGUE // DASHBOARD — USER TIER
```

### Page Header
```
AUTHENTICATION CONFIRMED.
Welcome, Operator.

ACCESS TIER:   USER
CLEARANCE:     STANDARD
```

### System Status Widget (This widget silently calls `/api/status` in the background)
```
WIDGET TITLE:   SYSTEM PULSE

UPTIME:         99.8%
STATUS:         OPERATIONAL
LAST CHECK:     [TIMESTAMP]
ACTIVE NODES:   3 / 3

WIDGET FOOTER:
  All systems nominal. Protected resources available via authorised endpoints.
```

### Main Dashboard Message
```
BODY TEXT:
  You're in — but not all the way in.

  This terminal recognises your identity.
  But identity is not the same as authority.

  Access level determines what you can see.
  You are currently operating at USER tier.

  The system does not hand out clearance.
  It verifies it.

  Consider what proof of authority might look like —
  and whether the system actually checks it properly.

HINT LINE (styled subtly, not obvious):
  [ Access level is determined by what your session claims — not who you are. ]
```

---

## PAGE 4B — Admin Panel (`/admin-panel`) — After JWT Tampering

### Browser Tab Title
```
EPILOGUE // ADMIN PANEL — ELEVATED ACCESS
```

### Page Header
```
ELEVATION CONFIRMED.
Welcome, Administrator.

ACCESS TIER:   ADMIN
CLEARANCE:     UNRESTRICTED
```

### Admin Panel Content
```
SECTION TITLE:   CLASSIFIED TRANSMISSIONS

BODY TEXT:
  You have accessed the administrator view.
  The system accepted your credentials without question.
  That should concern you — or impress you, depending on which side you're on.

  One final layer remains sealed.
  A vault. Locked behind an endpoint that does not appear on any public map.

  You've already been told it exists.
  Look at what the system quietly reported while you were logging in.

  The cookie left behind after your elevation — decode it.
  What it reveals is the key.
```

### Cookie (Set Server-Side After JWT Elevation — Base64 Encoded)
```
Cookie name:    x-op-token
Cookie value:   dW5sb2NrLXZhdWx0LTl4    (Base64 for: unlock-vault-9x)
```

> **Implementation note:** The cookie is visible in DevTools → Application → Cookies. Players decode the Base64 value to get `unlock-vault-9x`, which they POST to `/api/vault`.

---
---

## ENDPOINT 5A — GET `/api/status` (Background Call — Carries the Hint)

### Response Body
```json
{
  "status": "online",
  "uptime": "99.8%",
  "nodes": {
    "alpha": "operational",
    "beta": "operational",
    "gamma": "operational"
  },
  "note": "Protected resources are available at /api/vault for sessions with verified clearance. Consult your session cookies for access parameters."
}
```

> **Implementation note:** This endpoint is called silently by the dashboard page. The player discovers it in DevTools → Network tab. The `note` field plants both the endpoint name (`/api/vault`) and the cookie reference in one line.

---

## ENDPOINT 5B — GET `/api/vault` (Direct GET — Instruction Response)

> **This is the clearest hint in the chain — player who finds the endpoint via Network tab but tries a GET request receives full instructions on how to proceed.**

### GET Response Body
```json
{
  "status": "access_denied",
  "message": "This vault does not open from the outside.",
  "transmission": "You found the door. That is further than most get.",
  "instructions": {
    "method": "POST",
    "endpoint": "/api/vault",
    "content-type": "application/json",
    "body": {
      "key": "the value your session left behind — encoded, waiting to be read"
    }
  },
  "hint": "Check what was placed in your cookies after your elevation. Decode it. That is your key."
}
```

---

## ENDPOINT 5C — POST `/api/vault` (Correct Key — Success Response)

### Success Response Body
```json
{
  "status": "unlocked",
  "transmission": "Vault unsealed. You have reached further than this system intended.",
  "message": "The system does not speak plainly. It never has.",
  "hint": "The response has been encoded for transmission. Strip the outer layer first, then the inner.",
  "payload": "[DOUBLE-ENCODED-FLAG-HERE — generate by: Plaintext → Hex → Base64]"
}
```

> **Implementation note:** The `payload` value is generated at build time by taking the final plaintext message (flag + Google Form link), converting it to Hex, then Base64-encoding the Hex string. Store the result as a hardcoded constant in `/api/vault/route.ts`. Players decode it using CyberChef: `From Base64` → `From Hex`.

### Error Response Body (Wrong Key)
```json
{
  "status": "rejected",
  "message": "Incorrect key. The vault remains sealed.",
  "transmission": "Close — but the system does not reward guesses."
}
```

---
---

## STEP 6 — Double-Encoded Flag (Decoded via CyberChef)

> **The final flag is delivered as a `payload` field inside the `/api/vault` POST success JSON. Players decode it using CyberChef: `From Base64` → `From Hex`. Two operations. No tools to install.**

### Encoding Process (For the Organiser)
```
Step 1: Start with the plaintext message below.
Step 2: Convert the entire text to Hex.
Step 3: Take the resulting Hex string and Base64-encode it.
Step 4: The Base64 output is your `payload` value — paste it into /api/vault/route.ts.
```

### Plaintext Message (Before Encoding)
```
— EPILOGUE SYSTEM // FINAL TRANSMISSION —

You were told this door was closed.
You were told this system was sealed.
You found the cracks anyway.

That is exactly what we were looking for.

FLAG: Epilogue{y0u_r34d_b3tw33n_th3_pix3ls}

You have earned what was promised.
Submit the flag to claim your prize:

[ SUBMISSION FORM ]: https://forms.google.com/[PLACEHOLDER-LINK]

— ε
```

### How Players Decode (CyberChef Steps)
```
1. Go to gchq.github.io/CyberChef
2. Paste the `payload` value into the Input box.
3. Drag "From Base64" into the Recipe.
4. Drag "From Hex" into the Recipe below it.
5. The Output box shows the final plaintext message with the flag.
```

---
---

## DECOY PAGES (Dead-End Paths from robots.txt)

### `/internal-logs`
```
BROWSER TITLE:   EPILOGUE // ACCESS DENIED

BODY:
  403 — RESTRICTED ZONE

  You reached somewhere real.
  But this is not the path.

  Go back. Think again.

  — EPILOGUE SYSTEM
```

### `/archive-backup`
```
BROWSER TITLE:   EPILOGUE // ARCHIVE OFFLINE

BODY:
  This archive has been decommissioned.
  Nothing here. Nothing left.

  If you came looking for something — it was moved a long time ago.

  — EPILOGUE SYSTEM
```

### `/system-health`
```
BROWSER TITLE:   EPILOGUE // SYSTEM HEALTH

BODY:
  [ ALL SYSTEMS OPERATIONAL ]

  There is nothing for you here.
  The system is fine.
  Are you?

  — EPILOGUE SYSTEM
```

---
---

## QUICK REFERENCE — All Hints in Sequence

| Step | Where | Hint Delivered |
|---|---|---|
| 1 | Hidden HTML section | *"Find what this system has tried to hide from search engines."* |
| 2 | robots.txt | `/portal-x7-admin` path disclosed (among decoys) |
| 3 | Login error message | *"Look at what the page is already running."* (→ login-logic.js) |
| 4A | User dashboard body | *"Access level is determined by what your session claims — not who you are."* |
| 4B | Admin panel body + `/api/status` note | *"Look at what the system quietly reported… decode the cookie."* |
| 5A | GET `/api/vault` response | Full POST instructions + cookie decode hint |
| 5A | GET `/api/vault` response | Full POST instructions + cookie decode hint |
| 5B | POST `/api/vault` success `payload` field | Double-encoded flag + hint: *"Strip the outer layer first, then the inner."* |
| 6 | CyberChef output (From Base64 → From Hex) | Final flag + submission form link |

---

*End of content copy. Theme/visual styling to be added in `design.md` after Stitch prototypes are complete.*


---

*End of content copy. Theme/visual styling to be added in `design.md` after Stitch prototypes are complete.*
