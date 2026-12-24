Save-the-date site for Anith & Blessy — Next.js on Vercel.

## Getting Started

Media masters live in `assets/` (not committed). Sync before dev:

```bash
npm run media:sync    # copies to public/media/
npm run media:poster  # optional: public/poster.jpg from video
```

Copy env if you do not have `.env.local` yet:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) — full-screen black placeholder until Phase 3.

## Deploy to Vercel

1. Push the repo to GitHub (or GitLab).
2. Import at [vercel.com/new](https://vercel.com/new), or run `npx vercel login` then `npx vercel --prod`.

See [`phased-plan.md`](phased-plan.md) for phases.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
