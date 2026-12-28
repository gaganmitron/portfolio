# Gagan Kumar KS — Portfolio

Personal portfolio. Next.js (static export), TypeScript, plain CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

- Homepage and services: `components/portfolio.tsx`
- Projects and case-study content: `components/projects.ts`
- Case-study pages: `app/work/[slug]/page.tsx`
- Project inquiry: `components/project-inquiry.tsx` prepares a mailto draft with a manual copy alternative. It does not submit data or require an email service.
- Styles: `app/globals.css`
- Effects: `components/lattice.tsx` (hero canvas), `decrypt.tsx` (headline scramble), `terminal.tsx`, `tilt.tsx`

## Deploy (Cloudflare Pages)

Workers & Pages → Create → Pages → Connect to Git → pick this repo, then:

- Build command: `npm run build`
- Build output directory: `out`

Every push to `main` redeploys. Review changes on a branch before merging.

Keep private project screenshots, client details and unverified metrics out of the public site. Add confirmed job title and employment dates to the experience section when available.

