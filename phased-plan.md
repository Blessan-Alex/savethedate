# Save the Date — Phased Plan

One page, one link. Next.js on Vercel. Video plays **automatically**, **loops**, no tap-to-play overlay — seamless for guests.

**Your media:**
- Video: **20s**, **16:9**, **1920×1080** MP4 (downscaled from 4K)
- Audio: separate file **later** (M4A or MP3)
- Big files on **Vercel Blob**; small images in `public/`

---

## Phase 1 — Setup

**Goal:** App runs and deploys to Vercel.

- [x] Create Next.js (App Router) + Tailwind
- [x] Single route: `/` only
- [ ] Connect repo → Vercel → first deploy *(local git ready; see deploy steps below)*
- [x] Env vars ready for media URLs (empty until Phase 2) — [`.env.example`](.env.example), [`lib/media.ts`](lib/media.ts)

**Done when:** Production URL loads a simple full-screen layout on phone and desktop.

**Deploy (finish Phase 1):**

1. Push this folder to GitHub/GitLab (create empty repo, then `git remote add origin <url>` && `git push -u origin master`).
2. [vercel.com/new](https://vercel.com/new) → Import repo → Deploy, **or** run `npx vercel login` then `npx vercel --prod` from the project root.
3. Record production URL here: **\_pending\_**

---

## Phase 2 — Upload media (Vercel Blob)

**Goal:** Video not in git; fast deploys.

- [ ] Enable Vercel Blob on the project
- [ ] Upload `save-the-date-1080.mp4`
- [ ] Set `NEXT_PUBLIC_VIDEO_URL` in Vercel (and `.env.local` for dev)
- [ ] Export one poster frame → `public/poster.jpg` (optional fallback while video buffers)
- [ ] *(Later)* Upload audio → `NEXT_PUBLIC_AUDIO_URL`

**Done when:** Video URL works in env; poster in `public/` if used.

---

## Phase 3 — Autoplay video (loop, seamless)

**Goal:** Video starts on load, loops forever, no buttons or overlay.

- [ ] `<video>`: `autoPlay`, `loop`, `playsInline`, `muted={false}` if audio is in the file; see browser note below
- [ ] No controls, no “tap to play” screen
- [ ] `preload="auto"` for smooth start
- [ ] Layout: full viewport feel, 16:9 — `width: 100%`, `object-fit: contain`, sensible `max-height` so text can sit above/below
- [ ] Optional: hide poster once `playing`

**Browser note (keep it simple):** Some phones block **sound** until the user touches the page. Plan for **audio inside the MP4** and autoplay; test on iPhone early. If iOS blocks unmuted autoplay, the only fully seamless option on all devices is **muted** loop — decide after testing in Phase 6.

**Done when:** Open link → video plays and loops with no extra step on your target devices.

---

## Phase 4 — Audio (when file is ready)

**Goal:** Music matches the seamless experience.

**Pick one approach:**

- **A — Audio in the video file (simplest):** One MP4 with music mixed in; Phase 3 handles everything.
- **B — Separate audio file:** `<audio autoPlay loop>` started together with video on page load (same env URL pattern as video).

**Done when:** Music loops in sync with the experience you want; no tap required on devices you care about.

---

## Phase 5 — Text + light animation

**Goal:** Names, date, short line — minimal motion.

- [ ] Final copy: names, date, optional one line (location / tagline)
- [ ] CSS only: gentle fade or slide in (stagger if you like)
- [ ] Responsive type; readable on small screens
- [ ] Subtle scrim/gradient if text sits on top of video
- [ ] Respect `prefers-reduced-motion`

**Done when:** Text looks intentional and does not block the video.

---

## Phase 6 — Link preview + quick test

**Goal:** Ready to send the link.

- [ ] `title` + short `description` in layout metadata
- [ ] OG image `1200×630` → `public/og.jpg` (WhatsApp / iMessage preview)
- [ ] Favicon (optional)
- [ ] Test: autoplay + loop on iOS Safari, Android Chrome, desktop
- [ ] Share **production** Vercel URL only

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