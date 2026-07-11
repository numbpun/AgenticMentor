# DESIGN SYSTEM — "Mission Control"

Source of truth: `styles.css`. This document supersedes the earlier `design-language.md` (kept for
history). Identity: black + phosphor-amber CRT terminal, military mission-control voice, scanline +
noise overlays, **sharp corners everywhere — no border-radius exists in this system**.

## Typography

| Role | Font | Usage |
|---|---|---|
| Display | Chakra Petch (300–700) | All headings, buttons, labels, numbers. Uppercase, letter-spacing .04–.34em |
| Body | IBM Plex Mono (300–600) | 15px base, line-height 1.65 |
| Micro-labels | IBM Plex Mono 9–11px | letter-spacing .18–.28em, `--ink-faint`/`--ink-dim` |

Heading scale: hero `clamp(38px,6vw,72px)`; page h1 `clamp(26px,3.6vw,38px)` (lessons/sprints) or
`clamp(28px,4.4vw,44px)` (modules); section h2 20px; in-body h3 17px uppercase.

## Colors (CSS custom properties in `:root`)

| Token | Value | Semantic |
|---|---|---|
| `--bg` / `--bg-2` | #0a0906 / #12100a | page / rail gradient |
| `--panel` / `--panel-2` | #16130b / #1d1910 | cards, panels (hover) |
| `--line` / `--line-bright` | #2e2817 / #4a3f1e | borders default / emphasized |
| `--amber` / `--amber-dim` / `--amber-glow` | #ffb000 / #b87d00 / rgba(255,176,0,.14) | **action/primary**, CTAs, strong text |
| `--green` | #4ade80 | **verified/done**: proofs, cleared, shipped dots |
| `--red` | #ff5c47 | **danger**: failure modes, warnings, timer warn |
| `--cyan` | #5eead4 | **learning/inspection**: BRIEF labels, labs, `em`, resources, sprints' code |
| `--ink` / `--ink-dim` / `--ink-faint` | #e8ddc0 / #9a8e6a / #5d553d | text hierarchy |

Color law: amber = do, green = done, cyan = understand, red = beware. New content must keep this.

## Spacing & layouts

- App: fixed 300px left rail (`--rail-w`) + `.viewport` with `padding: 48px clamp(24px,6vw,96px) 120px`.
- Reading widths: `.lesson-shell` 780px, `.sprint-shell` 820px, `.lab-shell` 900px.
- Grids: `.mod-grid` `repeat(auto-fill,minmax(300px,1fr))` gap 14px; `.lab-strip` minmax(220px);
  `.res-grid` minmax(240px); `.muv-grid` `auto-fit minmax(170px,1fr)`.
- Section rhythm: `.section-head` margins 56px top / 22px bottom; phase labels 44px top / 18px bottom.

## Cards

- `.mod-card` — panel bg, 1px `--line`, hover: translateY(-2px) + amber top-bar sweep (`::after`
  scaleX). Variants: `.priority` (amber-dim border + ★), `.sprint` (cyan `.code` row, time/shipped badge).
- `.res-card` — resource links; cyan hover; `.res-type` badge (cyan; `.video` red, `.course` green).
- `.lab-chip` — dashed-border cyan hover chips (labs + module "Apply it" strips).
- `.mission-card` — amber-tinted BUILD card with floating "▸ BUILD MISSION" label (`::before`).
- `.milestone` — panel with 3px amber-dim left border; header `MS-n` + uppercase name; contains a checkpoint.
- `.callout` — 3px left border, tinted bg; default amber, `.danger` red, `.intel` cyan; `.co-label` header.
- `.muv-col` — MUV columns; `.must` amber-bordered, headers colored per column (amber/cyan/red/dim).

## Buttons

- `.btn-primary` — amber fill, dark text, glow shadow, hover lightens + lifts 1px.
- `.btn-ghost` — transparent, amber text, `--line-bright` border; hover amber border + glow bg.
- `.btn-complete` — green outline → green fill when `.is-done` (lessons).
- `.btn-shipped` — amber outline → amber fill when `.is-done` (sprints).
- `.copy-btn` — micro outline button in code titles; `.copied` turns green.
- `.toggle-group` — segmented control; `.on` segment amber-filled.
- `.reset-btn` — faint outline, red on hover.

## Navigation

- Left rail: logo (pulsing ⬢), "OPERATOR READINESS" striped `.meter`, nav sections labeled by
  `.nav-section-label` (TRAINING MODULES / SHIPPING SPRINTS / OPS TOOLS), footer status line +
  reset. `.nav-mod` rows: 2px left border + amber text when `.active`; `.mod-check` shows `n/t`,
  `◉ DONE` (modules) or `○/◉` (sprints).
- `.crumb` breadcrumbs top of every page. `.lesson-nav` prev/next at page bottom.
- `.next-sprint` — dashed cyan strip linking lessons/labs to their sprint.

## Code blocks

`.code-wrap` = `.code-title` bar (micro-label + COPY button injected by `enhanceCodeBlocks()`) over
a `pre` (#0d0b06 bg, 12.5px). Optional span classes `.c/.k/.s` for comment/keyword/string tints.
Every prompt/command in the curriculum ships inside one — completeness (copy-paste runnable) is a
content rule, not just styling.

## Resource cards

2–4 per lesson in `.res-grid`; type badge + title + one-line desc + `→ source` footer; external
links `target="_blank" rel="noopener"`. Sprint pages intentionally have none yet (see
`RESOURCE_REGISTRY_STATUS.md`).

## Responsive behavior

Single breakpoint **920px**: rail off-canvas (translateX(-100%), `.open` slides in with shadow), ☰
`.rail-toggle` fixed top-left, viewport margin drops, `.calc-grid`/`.pipe-board` collapse to one
column, module-page ghost number hidden. Grids self-collapse via auto-fill/auto-fit (MUV columns
stack at ~375px). Verified: no horizontal scroll at 375px.

## Animation patterns

Restraint is the pattern: `.fade-in` fadeUp entrance (staggered .06s via nth-child), hover lifts
(translateY -1/-2px), pulsing logo hex (3s), blinking status cursor (1.2s steps), meter width
transitions (.4–.6s cubic-bezier(.2,.8,.2,1)), simulator bars via requestAnimationFrame, timer
`.warn` color swap. No parallax, no page transitions, no scroll-jacking.

## Rules for new work

1. Reuse existing classes before writing CSS; new CSS must use the tokens.
2. Keep the labeling voice: `SPR-01`, `CHECKPOINT`, `T-MINUS`, `◉/○` state dots.
3. Respect the color law (amber/green/cyan/red semantics).
4. Sharp corners, 1px borders, uppercase display type, micro-labels.
