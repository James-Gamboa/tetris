# Tetris

Classic Tetris migrated to **Next.js 16.2**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **pnpm**.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm type-check
```

## Legacy reference

Original static assets are preserved in [`legacy/`](legacy/) for visual parity checks during migration.

## Deploy on Vercel

Push to GitHub and import the repository in Vercel. The default Next.js build settings work out of the box:

- Install command: `pnpm install`
- Build command: `pnpm build`
- Output: Next.js default
