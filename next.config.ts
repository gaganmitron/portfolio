import type { NextConfig } from 'next';

// Static export: `npm run build` writes plain HTML/CSS/JS to out/ for Cloudflare Pages.
const nextConfig: NextConfig = { reactStrictMode: true, output: 'export' };

export default nextConfig;
