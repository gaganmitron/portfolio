import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = 'Gagan Kumar KS | Freelance Technology Developer';
const description = 'Computer Science student and developer in Bengaluru. Available worldwide for freelance full-stack development, AI and automation, cybersecurity, and embedded systems projects.';

export const metadata: Metadata = {
  metadataBase: new URL('https://gagan-8li.pages.dev'),
  alternates: { canonical: '/' },
  title,
  description,
  openGraph: { title, description, type: 'website', url: '/' },
  twitter: { card: 'summary_large_image' },
  // Site is already dark; stops the Dark Reader extension rewriting the DOM (and causing hydration mismatches).
  other: { 'darkreader-lock': 'true' }
};

export const viewport: Viewport = { themeColor: '#0a0b0a', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: browser extensions inject attributes on <html>/<body>
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
