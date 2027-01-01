# Noah Services

Personal services and portfolio site for **Noah Devs**.

The look is described in [DESIGN.md](DESIGN.md) and outside assets in [CREDITS.md](CREDITS.md).

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- One stylesheet, `app/globals.css`, on Tailwind CSS 4
- The 3D cube is `components/home/world.js`, drawn with three.js
- Words and prices in `data/`: `packages.ts`, `projects.ts`, `about.ts`, `contact.ts`
- Plain files on Cloudflare Workers (`wrangler.jsonc`), at https://noahdevs.dev

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Going online

```bash
npm run deploy
```

This builds the site and puts it on https://noahdevs.dev. To go back to the version before:
`npx wrangler@4 rollback`.

## Contact details used on the site

WhatsApp and phone: +256 784 695549 · Email: noahdevsug@gmail.com · Instagram: [@noahdevsug](https://instagram.com/noahdevsug)
