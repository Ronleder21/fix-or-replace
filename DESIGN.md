---
version: alpha
name: Fix or Replace — Signal Editorial
description: >
  Editorial Swiss-minimal design system for "Fix or Replace", a Hebrew (RTL) web app that
  diagnoses broken home appliances and gives an objective verdict: fix it yourself, call a
  technician, or replace. Ivory and ink surfaces, one signal-yellow accent, and the
  dot-matrix display face Handjet used like the digital readout on an appliance.
colors:
  primary: "#0E0E0E"
  on-primary: "#F4F1EA"
  secondary: "#2A2A2A"
  tertiary: "#FFC400"
  on-tertiary: "#0E0E0E"
  neutral: "#6B6B6B"
  surface: "#F4F1EA"
  surface-alt: "#E9E4D8"
  surface-inverse: "#0E0E0E"
  on-surface: "#0E0E0E"
  on-surface-muted: "#6B6B6B"
  on-surface-inverse: "#F4F1EA"
  hairline: "#CFC8BA"
  hairline-inverse: "#3A3A3A"
  readout: "#FFC400"
  error: "#C2410C"
  verdict:
    fix: "#FFC400"
    technician: "#0E0E0E"
    replace: "#C2410C"
typography:
  display-xl:
    fontFamily: Handjet
    fontSize: 176px
    fontWeight: 700
    lineHeight: 0.82
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Handjet
    fontSize: 112px
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Handjet
    fontSize: 64px
    fontWeight: 600
    lineHeight: 0.95
  headline-md:
    fontFamily: Handjet
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1
  readout-xl:
    fontFamily: Handjet
    fontSize: 200px
    fontWeight: 300
    lineHeight: 0.8
    fontFeature: "'tnum' 1"
  readout-md:
    fontFamily: Handjet
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum' 1"
  label-caps:
    fontFamily: Handjet
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.14em
  body-lg:
    fontFamily: Heebo
    fontSize: 20px
    fontWeight: 300
    lineHeight: 1.55
  body-md:
    fontFamily: Heebo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Heebo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Heebo
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.2
rounded:
  none: 0px
  sm: 4px
  md: 12px
  lg: 24px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  2xl: 120px
  gutter: 24px
  page-margin: 80px
motion:
  state-change:
    duration: 160ms
    timingFunction: ease-out
  surface-enter:
    duration: 420ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.1, 1)
  surface-exit:
    duration: 240ms
    timingFunction: ease-in
  readout-count:
    duration: 900ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 16px 28px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.tertiary}"
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 16px 28px
    height: 52px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 15px 27px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 32px
  card-inverse:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-surface-inverse}"
    rounded: "{rounded.md}"
    padding: 32px
  readout-panel:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.readout}"
    typography: "{typography.readout-xl}"
    rounded: "{rounded.lg}"
    padding: 40px
  verdict-badge:
    backgroundColor: "{colors.verdict.fix}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  chip-symptom:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px 20px
  chip-symptom-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 56px
  ticker:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.readout}"
    typography: "{typography.label-caps}"
    height: 48px
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    height: 80px
---

# Fix or Replace — Design System

## Overview

**Product.** Fix or Replace is a Hebrew web app. A user describes a broken home appliance (type, brand, age, symptoms) in a short wizard and gets an objective economic verdict: **לתקן לבד** (fix it yourself), **להזמין טכנאי** (call a technician) or **להחליף לחדש** (replace). It then offers a DIY repair guide or a technician request.

**Personality.** Calm, honest, expert, a little witty. It should feel like an independent consumer magazine, not a store or a service company. It never pushes a sale.

**Creative concept: "Signal Editorial".** This is editorial Swiss minimalism, as in an architecture-studio portfolio or a design-gallery poster: ivory paper, black ink, a strict grid, hairline rules and a lot of air. Into that calm page we bring **the language of the appliance's own digital display**. The dot-matrix face Handjet shows the numbers, scores, error codes and headlines, as if they were lit on a washing-machine panel. One signal-yellow accent works like an indicator light.

**Language & direction.** All UI copy is Hebrew and **RTL**. Text is right-aligned, the logo sits top-right, and progress, steps and carousels flow right to left. Back arrows point right (→) and forward arrows point left (←). The brand name "Fix or Replace" stays in English. Numbers and prices stay LTR inside RTL lines (₪350–550).

**Mood references (attached moodboard).**
1. An architecture studio site: giant grotesk headline, a huge "95%" statistic, a yellow card over grayscale concrete, a black ticker bar.
2. A minimal gallery banner: a grayscale portrait over a yellow circle, a thin oversized "01" numeral, a vertical hairline.
3. A studio portfolio: a huge condensed wordmark over a photo, a vertical rotated "SERVICES" title, numbered process rows [01] [02] on black.
4. An editorial article card: ruled-paper texture on the right side and a full yellow photographic half on the left.

## Colors

The palette is paper, ink and one signal.

- **Surface `#F4F1EA` (ivory)** is the default page background. Use **surface-alt `#E9E4D8` (bone)** for alternating sections and wizard side panels.
- **Primary `#0E0E0E` (ink)** is for text, primary outlines and the full-black "inverse" sections. Use at least one inverse section per long page to create rhythm.
- **Tertiary / readout `#FFC400` (signal yellow)** is the only accent. It is used **once per screen as the hero gesture**: a big circle behind the hero image, the verdict, or the main call to action. Inside black readout panels it is the colour of the lit dot-matrix digits. Never use it for body text on ivory.
- **Neutral `#6B6B6B`** is for secondary text and captions. **Hairline `#CFC8BA`** is for 1px rules, card borders and grid lines.
- **Verdict colours:** fix = yellow, technician = ink, replace = burnt orange `#C2410C`. These appear only on the verdict badge and the result headline underline.
- Imagery is **grayscale with selective yellow**: candid photos of real technicians and handymen at work, where only the yellow/tan items (tool belt, work gloves, a tape measure) keep their colour, echoing the signal accent. Otherwise the only colour on the page comes from yellow, plus burnt orange for "replace".

**Photography direction.** Use authentic, warm, candid documentary-style photos of tradespeople, not stock-posed models. Show a technician kneeling at an open dishwasher with a clipboard, a close crop of a tool belt and gloved hands, or a smiling repairman working with a screwdriver inside a machine. Use natural window light, shallow depth of field, and crops at the hands and tools or at the waist. Convert to high-contrast black-and-white and keep only the yellow/tan tools in colour. Frame photos like gallery prints with hairline borders, or cut a figure out over the big yellow circle.

## Typography

There are two families with a clear division of roles.

- **Handjet** (display; dot-matrix, modular, variable `wght` 100–900, supports Hebrew) is for headlines, big numbers, scores, prices, error codes, step numbers, micro-labels and the ticker. Set it **very large and tight**: `display-xl` 176px for hero words like "תקן. או תחליף." and `readout-xl` 200px weight 300 for the economic score "82%". The light weight looks like an LED panel. Use uppercase English micro-labels in `label-caps` with wide tracking, for example `N° 01 / DIAGNOSE`, `STEP 03`, `ERR E21`.
- **Heebo** (text; neutral Hebrew grotesk) is for body copy, form fields, buttons, chips and navigation. `body-lg` weight 300 is for lead paragraphs, `body-md` for everything else.
- Never set long paragraphs in Handjet. Never set headlines in Heebo bold. That contrast is the core of the identity.
- Numbers use tabular figures. Prices always carry ₪.

## Layout

- The grid has 12 columns, a **80px page margin**, a 24px gutter and a 1440px max width. It is asymmetric and editorial: prefer 7/5 and 8/4 splits and 50/50 photo and text halves over centred stacks.
- Space is generous. Sections are separated by 120px (`2xl`), and grid lines and 1px hairlines are left visible as part of the look.
- Signature devices:
  - Oversized **outline or light numerals** (01, 02, 03) sitting behind content.
  - **Vertical rotated section titles** on the outer edge, for example "אבחון", "תוצאה" or "מדריך".
  - **Index labels** in label-caps.
  - Thin **crop marks** at card corners.
  - A **black ticker strip** scrolling "// לתקן לבד // להזמין טכנאי // להחליף לחדש //".
- The wizard uses a two-column layout: the question area (8 columns) and a sticky "summary so far" panel on bone (4 columns).
- **Desktop first** (1440px canvas), and every page must also work at mobile width (375px). The breakpoint is 768px.
- Below 768px: columns, cards and grids stack into one column, the page margin drops to 20px, display type gets smaller, and the navbar collapses into a hamburger menu. Nothing overflows sideways.

## Elevation & Depth

The design is flat and printed. Depth comes from **layering**, not shadows: type overlapping photographs, a photo cut out over the yellow circle, cards sitting on hairline grids. Shadows are allowed only as a very soft diffuse shadow under a cut-out figure. There are no drop shadows on cards or buttons. Black inverse sections and black readout panels provide contrast and depth.

## Shapes

- Buttons, chips and the verdict badge are **pills** (`rounded.full`).
- Cards use 12px corners and readout panels 24px. Inputs use 4px.
- The circle is the one graphic shape: a large signal-yellow disc behind hero photography, and small dots as bullets that echo the dot-matrix font.
- Lines are 1px hairlines throughout. Icons are line icons with a 1.5px stroke and no fills.

## Motion & Micro-interaction

- Score and price **readouts count up** (`readout-count`), like a display booting.
- Sections fade and rise 16px on enter (`surface-enter`).
- The ticker scrolls slowly and continuously.
- On hover, a primary button inverts from yellow on ink to ink with yellow text. Chips fill with ink when selected.
- The technician-price slider on the result screen updates the verdict live, and the verdict badge cross-fades between states.
- Respect reduced-motion preferences.

## Voice & Content Strategy

- The voice is short, direct and reassuring Hebrew, without technical jargon. Examples: "תשובה אובייקטיבית תוך 30 שניות.", "לפני שמזמינים טכנאי — בודקים כאן.", "כך לא יפקיעו לך מחיר."
- Speak to the user in plural/neutral Hebrew (התחילו, בחרו).
- Always show money as a range or a figure with ₪, and explain *why* a verdict was given in one line.
- Safety warnings in DIY guides are explicit and appear first (נתקו מהחשמל לפני שמתחילים).

## Components

- **Nav bar:** logo wordmark "Fix or Replace" top-right; links "איך זה עובד", "מדריכים", "לטכנאים"; on the left "התחברות" (ghost) and the yellow pill "התחל אבחון".
- **Readout panel:** a black rounded panel with a huge yellow Handjet number (score, price or error code) and a label-caps caption, like an appliance display. This is the signature component.
- **Verdict badge:** a yellow pill for fix, ink for technician, burnt orange for replace, with text in label-caps.
- **Cost comparison:** three columns (self-repair, technician, new) with a big Handjet price each and slim horizontal bars on hairline tracks.
- **Symptom chips:** outlined pills with a line icon; selected chips are ink-filled.
- **Wizard progress:** three numbered steps 01–03 on a hairline track, read right to left; the current step shows a yellow dot.
- **Appliance cards:** a 1.5px line icon of the appliance, the Hebrew name and an index number, with hairline borders. No product photos.
- **Guide step:** a giant Handjet step number, a photo and a short instruction, plus a part card showing SKU, price and buy link.
- **Forms:** large 56px inputs with a label above and hairline borders; the focus state is a 2px ink border.

## Do's and Don'ts

**Do**
- Use Handjet huge and confident for headlines and numbers, and Heebo for everything you read.
- Keep one yellow gesture per screen.
- Let hairline grids, white space and oversized numerals do the decorating.
- Use candid black-and-white photos of real technicians and handymen at work, keeping only the yellow tools in colour.
- Keep every screen RTL and in Hebrew. Design for desktop web (1440px) first, then check at 375px.

**Don't**
- No gradients, glassmorphism, neon glows or heavy shadows.
- No colourful stock illustrations or emoji-style icons.
- No generic SaaS dashboards with blue buttons and rounded white cards on grey.
- Don't use yellow for long text or more than one focal area per screen.
- Don't centre-align long Hebrew text, and don't mirror numbers or the English wordmark.
