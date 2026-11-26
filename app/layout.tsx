import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import { IconSprite } from "@/components/IconSprite";
import { SiteHeader } from "@/components/SiteHeader";
import { MainNavigation } from "@/components/MainNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { AccessibilityPanel } from "@/components/AccessibilityPanel";

const notoSans = localFont({
  src: [
    { path: "./fonts/noto-sans-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/noto-sans-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/noto-sans-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/noto-sans-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSansDevanagari = localFont({
  src: [
    {
      path: "./fonts/noto-sans-devanagari-devanagari-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/noto-sans-devanagari-devanagari-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Home | Northeast Frontier Railway",
    template: "%s | Northeast Frontier Railway",
  },
  description:
    "Northeast Frontier Railway (NFR), Ministry of Railways, Government of India - passenger services, tenders, vacancies, documents and contacts for the north-eastern region.",
  icons: {
    icon: [{ url: "/assets/images/favicon.png", type: "image/png", sizes: "180x180" }],
    apple: [{ url: "/assets/images/favicon.png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3578",
};

const a11yPrepaintScript = `
(function () { try { var s = JSON.parse(localStorage.getItem('nfr-a11y') || '{}'), c = document.documentElement;
  if (s.fs) { c.style.fontSize = s.fs + '%'; }
  ['dark', 'invert', 'sat', 'links', 'noimg', 'cursor'].forEach(function (k) { if (s[k]) { c.classList.add('a11y-' + k); } });
} catch (e) {} })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yPrepaintScript }} />
      </head>
      <body>
        <IconSprite />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <SiteHeader />
          <MainNavigation />
        </Suspense>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <AccessibilityPanel />
      </body>
    </html>
  );
}
