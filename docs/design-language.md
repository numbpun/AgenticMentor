# Design Language — "Mission Control" System

Source of truth: `styles.css`. Anything new MUST reuse these tokens and classes; do not invent a
second design system.

## Identity

Black + phosphor-amber CRT terminal. Scanline + noise overlays (`.scanlines`, `.noise`). Military
mission-control voice: MODULES are "missions," lessons are "briefings," completion is "CLEARED."

## Tokens (`:root`)

| Token | Value | Use |
|---|---|---|
| `--bg` / `--bg-2` | `#0a0906` / `#12100a` | Page / rail backgrounds |
| `--panel` / `--panel-2` | `#16130b` / `#1d1910` | Cards, panels |
| `--line` / `--line-bright` | `#2e2817` / `#4a3f1e` | Borders (default / emphasized) |
| `--amber` / `--amber-dim` / `--amber-glow` | `#ffb000` / `#b87d00` / `rgba(255,176,0,.14)` | Primary accent, CTAs, strong text |
| `--green` | `#4ade80` | Done/success states, proof items |
| `--red` | `#ff5c47` | Danger callouts, warnings |
| `--cyan` | `#5eead4` | BRIEF phase, labs, `em` text, resource cards |
| `--ink` / `--ink-dim` / `--ink-faint` | `#e8ddc0` / `#9a8e6a` / `#5d553d` | Text hierarchy |

## Typography

- Display: **Chakra Petch** (`--font-display`) — headings, buttons, labels. Uppercase + letter-spacing (.04–.34em).
- Body: **IBM Plex Mono** (`--font-mono`) — 15px base, 1.65 line-height.
- Micro-labels: 9–11px, letter-spacing .18–.28em, `--ink-faint`/`--ink-dim`.

## Layout

- Fixed 300px left rail (`--rail-w`), `.viewport` with `padding: 48px clamp(24px,6vw,96px) 120px`.
- Reading widths: lessons `.lesson-shell` 780px, labs `.lab-shell` 900px.
- <920px: rail slides off-canvas, ☰ `.rail-toggle` appears.
- Sharp corners everywhere — **no border-radius in this design system**.

## Core components (reuse these)

| Class | What it is |
|---|---|
| `.crumb` | Breadcrumb line |
| `.hero`, `.hero-stats`, `.hero-stat` | Home hero + stat grid |
| `.section-head` (+`.rule`, `.tag`) | Section titles with rule line |
| `.mod-grid` / `.mod-card` (+`.priority`) | Module cards, hover top-bar sweep |
| `.lab-strip` / `.lab-chip` | Dashed cyan lab links |
| `.lesson-row` | Module page lesson list rows |
| `.phase-label` (`.brief` cyan, `.build` amber, `.proof` green, `.resources` dim) | Lesson phase banners |
| `.mission-card` | Amber-bordered BUILD card with "▸ BUILD MISSION" floating label |
| `.proof-list` / `.proof-item` (+`.checked`) | Clickable proof checkboxes |
| `.res-grid` / `.res-card` (+`.res-type`) | External resource cards |
| `.callout` (default amber, `.danger` red, `.intel` cyan) with `.co-label` | Inline callouts |
| `.tbl` | Data tables (amber first column) |
| `.code-wrap` + `.code-title` + `pre` | Code blocks; `app.js` injects COPY buttons |
| `.btn` `.btn-primary` / `.btn-ghost` | CTAs |
| `.btn-complete`, `.complete-bar` | Lesson completion |
| `.lab-panel`, `.lab-controls`, `.toggle-group` | Lab UI chrome |
| `.meter` / `.meter-fill`, `.mini-meter` | Progress bars (striped amber) |
| `.fade-in` | Entrance animation (staggered via nth-child) |

## Motion

Subtle only: `fadeUp` entrance, hover translateY(-1/-2px), pulsing logo hex, blinking status
cursor. Transitions .15–.25s. No parallax, no page transitions.

## Rules for new content

1. Use existing classes first; add new CSS only for genuinely new component types, using the tokens above.
2. Keep the labeling voice: `SPR-01`, `T-MINUS`, `CHECKPOINT`, `SHIPPED`.
3. Amber = action/primary, green = verified/done, cyan = learning/inspection, red = failure modes.
4. Sharp corners, 1px borders, uppercase display type, micro-letter-spaced labels.
