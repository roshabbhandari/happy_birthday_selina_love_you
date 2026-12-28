# Selina — An Interactive Birthday Experience

A mobile-first, romantic interactive birthday experience dedicated to Selina, built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Personalization

All personal text and media are centralized so you can customize everything without touching component code:

- **Text & Messages**: Edit `src/data/content.ts` (recipient name, intro copy, birthday reveal, personal letter, surprise message, and final note).
- **Photos & Videos**: Drop your files into `public/media/photos/` and `public/media/video/` and update `src/data/media.ts`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The optimized static bundle is generated in `dist/`.

## Hosting & Deployment

Because this is a static Vite + React application, you can deploy `dist/` to any static host:

- **Vercel**: Connect the repository or run `npx vercel --prod` (build command: `npm run build`, output directory: `dist`).
- **Netlify**: Drag and drop `dist/` or connect the repository (build command: `npm run build`, publish directory: `dist`).
- **Cloudflare Pages**: Connect the repository (build command: `npm run build`, output directory: `dist`).
