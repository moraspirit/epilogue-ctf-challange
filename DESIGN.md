---
name: Terminal Pulse
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0d0e0f'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#292a2a'
  surface-container-highest: '#343535'
  on-surface: '#e3e2e2'
  on-surface-variant: '#b9ccb2'
  inverse-surface: '#e3e2e2'
  inverse-on-surface: '#303031'
  outline: '#84967e'
  outline-variant: '#3b4b37'
  surface-tint: '#00e639'
  primary: '#ebffe2'
  on-primary: '#003907'
  primary-container: '#00ff41'
  on-primary-container: '#007117'
  inverse-primary: '#006e16'
  secondary: '#c9c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#fcf8f8'
  on-tertiary: '#313030'
  tertiary-container: '#dfdcdb'
  on-tertiary-container: '#616060'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#72ff70'
  primary-fixed-dim: '#00e639'
  on-primary-fixed: '#002203'
  on-primary-fixed-variant: '#00530e'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c9c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e3e2e2'
  surface-variant: '#343535'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.05em
  headline-lg:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Anton
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 64px
  container-max: 1440px
---

## Brand & Style

This design system draws from the high-energy intersection of underground electronic music and elite cybersecurity culture. The brand personality is exclusive, clandestine, and raw. It targets a tech-literate audience that thrives in low-light, high-intensity environments—whether they are solving cryptographic puzzles or attending a live synth-heavy performance.

The visual style is **Cyber-Brutalism**. It utilizes high-contrast interfaces, sharp structural lines, and digital "glitch" aesthetics. Every element should feel like a piece of restricted hardware or a live event console. The emotional response is one of urgency and technical mastery, evoked through deep blacks, piercing neon accents, and glowing status indicators that mimic terminal readouts.

## Colors

The palette is strictly nocturnal, optimized for OLED displays and low-light environments.

*   **Primary (Neon Green):** Used exclusively for interactive elements, data highlights, and status indicators. It should carry a CSS `drop-shadow` or `box-shadow` glow to simulate a CRT phosphor effect.
*   **Background (Pure Black):** The foundation of the UI. This creates the "infinite depth" required for neon elements to pop.
*   **Surfaces (Dark Grays):** Used for card containers and sectional divisions. These must remain distinct from the background but subtle enough to not compete with content.
*   **Semantic Colors:** Red (#ffb4ab / #93000a) is reserved for "Critical System Failure" or "Sold Out" states, maintaining the high-contrast aesthetic.

## Typography

The typography strategy relies on the tension between three distinct families:

1.  **Impactful Headlines:** **Anton** provides the raw, condensed energy of concert posters. Use it sparingly for massive display text and primary section headers. Always in uppercase.
2.  **Terminal Data:** **JetBrains Mono** is used for all metadata, system labels, and technical stats. This reinforces the "hacker" aesthetic and ensures data density remains legible.
3.  **Human Interface:** **Inter** handles all long-form reading and body descriptions. Its neutrality balances the aggressive nature of the headlines.

Apply a subtle 0.5px text-shadow of the primary color to the `code-sm` and `label-caps` roles to simulate a digital scanline glow.

## Layout & Spacing

This design system follows a rigorous **8px grid system**, but uses a **4px baseline** for tight technical data.

*   **The Grid:** Use a 12-column fluid grid for desktop. For the "Hacker" aesthetic, overlay a subtle 32x32px CSS grid pattern at 5% opacity across the primary background.
*   **Scanning Margins:** Large side margins on desktop (64px) create a focused "command center" feel.
*   **Technical Density:** Components like data tables or status lists should use compact padding to allow for high information density, characteristic of terminal interfaces.
*   **Adaptive Flow:** On mobile, margins shrink to 20px, and horizontal lists (like concert lineups) should transform into vertical stacks or high-velocity carousels.

## Elevation & Depth

Traditional shadows are replaced by **Illumination and Borders**. In this dark environment, depth is perceived through light emission, not light obstruction.

*   **Tier 0 (Background):** #0A0A0A. Often featuring a static-noise texture or grid lines.
*   **Tier 1 (Surfaces):** #111111 with a 1px solid border of #1A1A1A or a custom neon/error border.
*   **Tier 2 (Active/Hover):** Surfaces gain a 1px border of #00FF41 and an outer glow (`box-shadow: 0 0 10px rgba(0, 255, 65, 0.3)`).
*   **Glitch Layer:** For temporary high-elevation elements (like modals), use a "split-RGB" border effect or a flickering animation to suggest system instability.

## Shapes

The shape language is **aggressive and architectural**. 

*   **Zero Radius:** All primary UI components (buttons, cards, inputs) must use 0px border-radius. Sharp corners reinforce the brutalist and technical nature of the system.
*   **Angled Accents:** Use 45-degree "dog-ear" clips on the corners of containers or buttons to mimic military-grade hardware interfaces.
*   **Dividers:** Vertical and horizontal lines should be 1px wide, using the tertiary color or a low-opacity green.

## Visual Effects & Animations

To capture the feeling of an active, declassified surveillance grid, several atmospheric overlays and animations are defined:

*   **CRT Scanlines (`.scanline` / `.crt-overlay`):**
    - A screen-wide vertical scanline sweeping downwards continuously (`@keyframes scanline` moving a light green transparent band from `0%` to `100vh`).
    - A static overlay representing CRT screen curvature and RGB grid lines (using standard linear-gradients for vertical scanlines and red/green/blue tiny pixel lines).
*   **Atmospheric Laser Scanner:** An absolute-positioned thin green scanner line with a drop-shadow glow that sweeps vertically at random intervals across the viewport (`id="scanner"` with `requestAnimationFrame`).
*   **Faint Glow Watermark:** Giant back-layered display headings (e.g. 403) scaled to large viewport widths (`25vw` to `35vw`), blurred, and rendered in ultra-low opacity green/red to form background context.

## Components & Interactive States

*   **Buttons:** Primary buttons are solid #00FF41 with black #0A0A0A text. They have a 4px offset "ghost" border that appears on hover. Secondary buttons are transparent with a 1px green border.
*   **Status Indicators:** Small circular or rectangular dots. Pulsing animations indicate "Live" or "Active Connection" states.
*   **Cards:** Solid #111111 background. Headers are separated by a 1px line. All cards must feature a "terminal-style" ID tag in the top right corner (e.g., `REF_0042`).
*   **Input Fields:** Ghost inputs with only a bottom border. On focus, the bottom border glows green (or red in error states). A caret prefix `>` dynamically fades in / shifts opacity on focus using `group-focus-within` transitions.
*   **Progress Bars / Gauges:** Segmented blocks rather than smooth fills, mimicking vintage loading sequences.
*   **Chips/Tags:** Monospace text enclosed in square brackets, e.g., `[ ENCRYPTED ]` or `[ STAGE_A ]`.
*   **System Pulse Widget:** Compact metadata container displaying UPTIME, STATUS, and ACTIVE NODES with pulsing status dots (`.pulse-active`).
*   **Live Data Stream Logs:** Rolling hex stream blocks displaying random `0x##` changes, with typewriter reveal logic, and pulsed lines.
*   **Typewriter Decryptor Hover effect:** JavaScript-driven character decoding scrambling matrix effect when hover actions occur on label components.
*   **Glitch text:** Split RGB text shadows (`text-shadow: 2px 0 #ff003c, -2px 0 #00e6ff`) that shift dynamically on hover or trigger keyframes.