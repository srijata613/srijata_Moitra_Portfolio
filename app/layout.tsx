import type { Metadata, Viewport } from "next";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "./globals.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/base.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/folder.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/cover-experience.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/journal.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/github-contact.css";
// @ts-ignore: CSS side-effect import is resolved by the Next.js bundler.
import "../styles/controls.css";

export const metadata: Metadata = {
  title: "Srijata Moitra Portfolio",
  description: "Portfolio of Srijata Moitra, Computer Science and Engineering undergraduate."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

/* Resolves the skin before first paint so the theme never flashes. */
const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem('sm-theme')||'system';var light=p==='light'||(p==='system'&&matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.setAttribute('data-skin',light?'light':'dark');document.documentElement.setAttribute('data-pref',p)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-skin="dark" data-pref="system" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300;500;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Caveat:wght@500;700&display=swap"
        />
        <noscript>
          <style>{`.folder{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}