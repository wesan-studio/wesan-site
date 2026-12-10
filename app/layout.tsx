import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Nav, Footer } from './_components/shared';
import { CommandPalette } from './_components/cmdk';
import { ContentProvider } from '@/lib/content-provider';
import { getContent } from '@/lib/content';
import { SITE_OG, SITE_URL } from '@/lib/meta';
import './globals.css';
import './blade.css';
import './pages.css';
import './post.css';

const interTight = Inter_Tight({ variable: '--font-inter-tight', subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'] });
const jetbrainsMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'] });
/* Archivo (OFL, Omnibus-Type), the display voice: variable in width (62 to 125) and weight (100 to 900),
   subset to Latin. The upright face is preloaded for the hero; the italic loads only where it is used. */
const archivo = localFont({
  variable: '--font-archivo',
  src: [{ path: './fonts/archivo/Archivo-var.woff2', weight: '100 900', style: 'normal' }],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});
const archivoItalic = localFont({
  variable: '--font-archivo-italic',
  src: [{ path: './fonts/archivo/Archivo-Italic-var.woff2', weight: '100 900', style: 'italic' }],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  preload: false,
});

const DESCRIPTION = 'Wesan is a London software company building Meltir, an AI workspace, Levios AI, a social content assistant for small businesses, and Dante, a health coach.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Wesan · Practical AI, useful software', template: '%s · Wesan' },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { ...SITE_OG, url: '/', description: DESCRIPTION },
  twitter: { card: 'summary_large_image' },
  icons: {
    // Wesan mark on night navy; the same tile reads on light and dark browser chrome.
    icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }],
    apple: { url: '/brand/apple-touch-icon.png', sizes: '180x180' },
  },
};

/* Dark is the default. A stored choice of light, or auto (follow the OS), is set before the first paint.
   `js` marks that script runs, so a scroll story can draw its first frame in CSS without a jump. */
const THEME_INIT = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='auto')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();

  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable} ${archivo.variable} ${archivoItalic.variable}`} suppressHydrationWarning>
      <body>
        {/* Applies a saved theme before hydration so the page never flashes the other mode. */}
        <Script id="theme-init" strategy="beforeInteractive">{THEME_INIT}</Script>
        <a href="#main" className="skip-link">Skip to content</a>
        <ContentProvider value={content}>
          <CommandPalette />
          <Nav />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </ContentProvider>
      </body>
    </html>
  );
}
