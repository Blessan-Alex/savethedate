# Save the Date — Phased Plan

One page, one link. Next.js on Vercel. Video plays **automatically**, **loops**, no tap-to-play overlay — seamless for guests.

**Your media:**
- Video: **20s**, **16:9**, **1920×1080** MP4 — masters in `assets/`, synced to `public/media/` for local dev
- Audio: separate **AAC** (`music.aac`), synced alongside video
- **Local:** `/media/...` via `.env.local` · **Production (later):** Vercel Blob URLs

---

## Phase 1 — Setup

**Goal:** App runs locally (deploy when ready).

- [x] Create Next.js (App Router) + Tailwind
- [x] Single route: `/` only
- [x] Env vars ready for media URLs — [`.env.example`](.env.example), [`lib/media.ts`](lib/media.ts)
- [x] **Local:** full-screen shell — `npm run dev` → http://localhost:3000
- [ ] **Later:** Connect repo → Vercel → first deploy

**Done when (local):** `npm run dev` shows full-screen layout on phone and desktop.

### Phase 1 — deploy (later)

1. Push to GitHub/GitLab (`git remote add origin <url>` && `git push -u origin master`).
2. [vercel.com/new](https://vercel.com/new) → Import repo → Deploy, **or** `npx vercel login` then `npx vercel --prod`.
3. Record production URL here: **\_pending\_**

---

## Phase 2 — Media

**Goal:** Video and music reachable at stable URLs; ready for Phase 3 player.

### Phase 2 — local (done)

- [x] Masters in `assets/` (gitignored); sync with `npm run media:sync` → `public/media/`
- [x] `.env.local` — `NEXT_PUBLIC_VIDEO_URL`, `NEXT_PUBLIC_AUDIO_URL` (`/media/...`)
- [x] Poster → `public/poster.jpg` (`npm run media:poster` after sync)
- [x] `assets/` and `public/media/*` gitignored; [`scripts/sync-local-media.mjs`](scripts/sync-local-media.mjs)

**Done when (local):** `http://localhost:3000/media/save-the-date-1080.mp4` and `/media/music.aac` return 200.

### Phase 2 — production (later, Vercel Blob)

- [ ] Enable Vercel Blob on the project
- [ ] Upload `save-the-date-1080.mp4` and `music.aac`
- [ ] Set `NEXT_PUBLIC_VIDEO_URL` and `NEXT_PUBLIC_AUDIO_URL` to Blob public URLs in Vercel (not `/media/...`)

---

## Phase 3 — Autoplay video (loop, seamless)

**Goal:** Video starts on load, loops forever, no buttons or overlay.

- [x] `<video>`: `autoPlay`, `loop`, `playsInline`, `muted` (silent MP4; music is separate) — [`components/Invite.tsx`](components/Invite.tsx)
- [x] No controls, no “tap to play” screen
- [x] `preload="auto"` for smooth start
- [x] Layout: full viewport feel, 16:9 — `width: 100%`, `object-fit: contain`, `max-h-[85dvh]`
- [x] Hide poster overlay once `playing`

**Browser note:** Video autoplays muted. **Music** is Phase 4 — unmuted `<audio>` may be blocked on iOS until a gesture; **retest on real iPhone in Phase 6.**

**Done when:** Open link → video plays and loops with no extra step on your target devices.

---

## Phase 4 — Audio (when file is ready)

**Goal:** Music matches the seamless experience.

**Approach: B — separate audio file** (`music.aac` via `NEXT_PUBLIC_AUDIO_URL`)

- [x] `<audio loop>` + coordinated `play()` with video (wait for both, sync on loop) — [`components/Invite.tsx`](components/Invite.tsx), [`lib/wait-for-media.ts`](lib/wait-for-media.ts)

**Done when:** Music loops in sync with the experience you want; no tap required on devices you care about. *(Confirm on iPhone in Phase 6.)*

---

## Phase 5 — Text + light animation

**Goal:** Names, date, short line — minimal motion.

- [x] Final copy — [`components/InviteCopy.tsx`](components/InviteCopy.tsx), per [`typography-animation-design.md`](typography-animation-design.md)
- [x] CSS only: `inviteReveal` / staggered delays in [`app/globals.css`](app/globals.css)
- [x] Responsive `clamp()` type; Google Fonts in [`app/layout.tsx`](app/layout.tsx)
- [x] Top/bottom scrim gradients on [`components/Invite.tsx`](components/Invite.tsx)
- [x] `prefers-reduced-motion` in globals.css

**Done when:** Text looks intentional and does not block the video.

---

## Phase 6 — Link preview + quick test

**Goal:** Ready to send the link.

- [x] `title` + `description` + Open Graph / Twitter in [`app/layout.tsx`](app/layout.tsx) (`metadataBase`, `NEXT_PUBLIC_SITE_URL` on deploy)
- [x] OG image `1200×630` → `public/og.jpg` (`npm run media:og`)
- [x] App icon → `app/icon.jpg` (`npm run media:icon`)
- [ ] **Manual test:** video + audio start in sync; loop in sync — desktop, **iOS Safari**, Android Chrome
- [ ] Share **production** Vercel URL only (\_pending\_ deploy)

**Done when:** You’re happy sending the link as-is.

---

## Phase 7 — Optional (only if needed)

- [ ] Custom domain on Vercel
- [ ] `noindex` if you don’t want search engines
- [ ] Second 720p file only if 1080 is slow on cellular (same autoplay/loop behavior)

---

## Not building

- No tap-to-play, no login, no database, no CMS, no extra pages

---

## End-state files

```
app/
  page.tsx
  layout.tsx
  globals.css
components/
  Invite.tsx          # video (+ audio if separate) + text
public/
  poster.jpg          # optional
  og.jpg
.env.local            # NEXT_PUBLIC_VIDEO_URL, NEXT_PUBLIC_AUDIO_URL
```

---

## Order

**Setup → Blob (1080 MP4) → autoplay loop video → audio (in file or separate) → text/CSS → OG + device test → send link.**

---

## 1080 export reminder

- MP4, H.264, **1920×1080**, ~5–8 Mbps for 20s (~12–20 MB)
- If using separate audio later: video can be silent; if one file: AAC in MP4