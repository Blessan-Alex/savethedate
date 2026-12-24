# Typography, Animation & Placement — Anith & Blessy Save the Date

**Purpose:** Overlay spec for a seamless autoplay loop. **Video leads; text supports.**  
**References:** Stationery-style vertical mocks — abstracted for **1920×1080** web video (subjects ~middle center, walking toward/away).

---

## 1. Design principles

| Principle | Rule |
|-----------|------|
| **Video first** | Keep **~40% vertical center** largely free of text (couple zone). |
| **Less copy on screen** | Never show all blocks at full strength at once; **sequence**, then **hold** quietly. |
| **One aesthetic family** | Romantic editorial: **serif + script + tracked sans** — all white / off-white. |
| **Motion** | Slow, soft, no bounce — **fade + slight upward drift** only. |
| **Loop** | Animate **once per visit**; after ~15s everything settles to a calm **end state** for the remaining loops. |
| **Verse** | Small, low contrast, feels like a whisper — not a third "hero." |

---

## 2. Type system (fonts)

Use **Google Fonts** (simple delivery via `next/font/google`). No extra libraries required.

| Role | Font | Weight / style | Used for |
|------|------|----------------|----------|
| **Display serif** | [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) | 400–500, small caps optional | `14.01.2027`, reference line for verse |
| **Grace serif** | [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) | 300 italic + 400 | Opening lines, verse body |
| **Name script** | [Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script) *or* [Luxurious Script](https://fonts.google.com/specimen/Luxurious+Script) | 400 | `Anith & Blessy` |
| **Label sans** | [Josefin Sans](https://fonts.google.com/specimen/Josefin+Sans) | 300, `letter-spacing: 0.35em`, uppercase | `Mark your calendar` |

**Color:** `#FFFFFF` at 92–100% for heroes; verse at **55–65%** white.  
**Optional accent:** Thin botanical SVG (white stroke ~1px), like references — **beside names only**, never in center band.

**Fallback stack:** `Georgia, "Times New Roman", serif` / `system-ui, sans-serif`.

---

## 3. Copy blocks & hierarchy

| Order | Content | Visual weight |
|-------|---------|----------------|
| A | *A union in His grace* | Line 1 — elegant, italic serif |
| B | *With grateful hearts,* / *we begin a new chapter.* | Two lines, smaller, staggered |
| C | **ANITH & BLESSY** | Hero script (not louder than date) |
| D | MARK YOUR CALENDAR | Micro label, wide tracking |
| E | **14.01.2027** | Peak serif moment (largest type) |
| F | Ecclesiastes 4:12 (NIV) + citation | Smallest, 2–3 lines max on mobile |

**Verse copy:**

> Though one may be overpowered, two can defend themselves. A cord of three strands is not quickly broken.  
> Ecclesiastes 4:12 (NIV)

**Formatting date (match mock energy):** `14.01.2027` with optional thin separators in serif — e.g. `14 · 01 · 2027` on desktop only if it stays readable on mobile.

---

## 4. Placement map (safe zones)

Video subjects: **horizontal center**, **vertical ~35–70%**. Text lives in **upper** and **lower** thirds only.

```
┌─────────────────────────────────────┐  0%
│  ZONE TOP (text OK)                 │
│  • A union in His grace             │
│  • With grateful hearts…            │
├─────────────────────────────────────┤  ~28%
│                                     │
│     ZONE CENTER — KEEP CLEAR        │
│     (couple / walk path)            │
│                                     │
├─────────────────────────────────────┤  ~72%
│  ZONE BOTTOM (text OK)              │
│  • Anith & Blessy (+ optional vine) │
│  • Mark your calendar               │
│  • 14.01.2027                       │
│  • verse (small)                    │
└─────────────────────────────────────┘  100%
```

### Position spec (CSS-friendly)

| Block | Anchor | `top` / `bottom` | Horizontal |
|-------|--------|------------------|------------|
| A + B | top | `top: 6–10%` (safe area: `max(6%, env(safe-area-inset-top))`) | center, `max-width: 88%` |
| C–E | bottom stack | `bottom: 8–12%` above safe area | center, stack with `gap: 0.35–0.6rem` |
| F (verse) | bottom | `bottom: 2–4%` | center, `max-width: 92%`, `padding-inline: 1rem` |

**Desktop (letterboxed 16:9):** Same % zones on the **video frame** (position text relative to video container, not the letterbox gutters).

**Scrim (readability without killing video):**

- Top: `linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 22%)`
- Bottom: `linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 28%)`  
  Pointer-events: none; sits **under** text, **over** video.

---

## 5. Type scale (responsive)

Use `clamp()` — adjust after real video test.

| Block | Size (mobile → desktop) | Notes |
|-------|---------------------------|--------|
| A | `clamp(1.1rem, 2.8vw, 1.65rem)` | italic |
| B | `clamp(0.95rem, 2.2vw, 1.25rem)` | line-height 1.45 |
| C | `clamp(2.2rem, 7vw, 3.75rem)` | script — watch descenders |
| D | `clamp(0.55rem, 1.4vw, 0.7rem)` | tracking as above |
| E | `clamp(1.75rem, 5vw, 2.75rem)` | Bodoni Moda, tight line-height |
| F | `clamp(0.6rem, 1.5vw, 0.75rem)` | italic, opacity ~0.6 |

---

## 6. Animation choreography

**Easing (all moves):** `cubic-bezier(0.22, 1, 0.36, 1)`  
**Default duration:** 1.4s (verse: 1.8s)  
**Transform:** `translateY(14px) → 0` with `opacity: 0 → 1`  
**No:** bounce, spin, blur-heavy effects, typing cursors.

### Timeline (first ~18s of the 20s loop)

| Time | What happens |
|------|----------------|
| **0.0–2.0s** | Video only — no text (let motion read). |
| **2.0s** | **A** enters. |
| **3.4s** | **B** line 1 enters. |
| **4.6s** | **B** line 2 enters. |
| **6.5s** | **C** names enter (script draws attention to lower third). |
| **8.0s** | **D** label enters (subtle). |
| **9.2s** | **E** date enters — peak moment. |
| **11.5s** | **A + B** optionally soften to **opacity 0.35** (still readable but defer to couple). |
| **13.0s** | **F** verse fades in to **opacity 0.6**. |
| **15s+** | **End state:** C, D, E full; F subtle; A/B ghosted or hidden — holds through video loop. |

**On video loop:** Do **not** replay the full sequence (avoids flicker). Text stays in end state.

**`prefers-reduced-motion`:** All blocks visible immediately, no movement, verse at 0.65 opacity.

---

## 7. Implementation notes (when you build)

- One wrapper: `position: absolute; inset: 0` on the video container.
- Each block: `data-phase` or CSS animation-delay from table above.
- Prefer **CSS `@keyframes`** per block (matches phased-plan simplicity).
- Optional upgrade: Framer Motion with `transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] }` — only if CSS feels fiddly.
- `pointer-events: none` on all typography layers.

---

## 8. Abstracted from reference images

| From mocks | On the site |
|------------|-------------|
| Stacked date at top with serifs | Becomes **bottom hero** `14.01.2027` so top stays for grace copy. |
| Large script names | **C** in bottom zone, optional small vine left of names. |
| "SAVE THE DATE" spaced sans | Rephrased as **Mark your calendar** (same visual role as label **D**). |
| White on forest | Same + gradient scrims for web compression artifacts. |

---

## 9. Delivery checklist (design done when)

- [x] Fonts loaded (3–4 families max)
- [x] Overlays anchored to **video frame** (`invite-stage`) — verify on **iPhone + desktop** against real footage
- [x] Full sequence watched twice on loop — no flash on repeat (CSS animations once per visit)
- [x] Verse readable but clearly tertiary
- [ ] Couple never covered during walk segments — spot-check at 5s, 10s, 15s on your devices after this alignment pass

---

## 10. Tie-in to `phased-plan.md`

- **Phase 5** implements this file: `Invite.tsx` + `globals.css` keyframes.
- **Phase 6** OG image: still frame with **C + E** (names + date), not full verse.