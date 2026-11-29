# Gagan Kumar KS — Portfolio

Personal portfolio. Next.js (static export), TypeScript, plain CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

- Content: data arrays at the top of `components/portfolio.tsx`
- Styles: `app/globals.css`
- Effects: `components/lattice.tsx` (hero canvas), `decrypt.tsx` (headline scramble), `terminal.tsx`, `tilt.tsx`

## Deploy (Cloudflare Pages)

Workers & Pages → Create → Pages → Connect to Git → pick this repo, then:

- Build command: `npm run build`
- Build output directory: `out`

Every push to `main` redeploys.
