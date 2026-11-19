import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Nav, Footer } from './_components/shared';
import { CommandPalette } from './_components/cmdk';
import { Motion } from './_components/motion';
import { ContentProvider } from '@/lib/content-provider';
import { getContent } from '@/lib/content';
import './globals.css';

const interTight = Inter_Tight({ variable: '--font-inter-tight', subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'] });
const jetbrainsMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'] });

const DESCRIPTION = 'Wesan is a London software company building Meltir, an AI workspace, and Levios AI, a social content assistant for small businesses.';

export const metadata: Metadata = {
  metadataBase: new URL('https://wesan.co'),
  title: { default: 'Wesan · Practical AI, useful software', template: '%s · Wesan' },
  description: DESCRIPTION,
  openGraph: { type: 'website', siteName: 'Wesan', locale: 'en_GB', description: DESCRIPTION },
  twitter: { card: 'summary_large_image' },
  icons: {
    // MELTIR shield on night navy (logo kit); the same tile reads on light and dark browser chrome.
    icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }],
    apple: { url: '/brand/apple-touch-icon.png', sizes: '180x180' },
  },
};

const THEME_INIT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();

  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body>
        {/* Applies a saved theme before hydration so the page never flashes the other mode. */}
        <Script id="theme-init" strategy="beforeInteractive">{THEME_INIT}</Script>
        <a href="#main" className="skip-link">Skip to content</a>
        <ContentProvider value={content}>
          <CommandPalette />
          <Motion />
          <Nav />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </ContentProvider>
      </body>
    </html>
  );
}
