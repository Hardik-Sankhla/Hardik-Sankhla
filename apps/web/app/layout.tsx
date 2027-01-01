import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import Analytics from "../components/Analytics";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hardik-sankhla.vercel.app"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Hardik Sankhla | AI Systems & ML Infrastructure Engineer",
    template: "%s | Hardik Sankhla",
  },
  description:
    "AI Systems & ML Infrastructure Engineer building evaluation harnesses, isolated agent environments, and observable async backends.",
  keywords: [
    "Hardik Sankhla",
    "AI Systems Engineer",
    "ML Infrastructure",
    "Agent Evaluation",
    "OpenTelemetry",
    "FastAPI",
  ],
  openGraph: {
    title: "Hardik Sankhla | AI Systems & ML Infrastructure Engineer",
    description:
      "Evaluation harnesses, isolated agent environments, from-scratch LLM research, and async backend infrastructure.",
    url: "https://hardik-sankhla.vercel.app",
    siteName: "Hardik Sankhla",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardik Sankhla | AI Systems & ML Infrastructure Engineer",
    description:
      "Evaluation harnesses, isolated agent environments, from-scratch LLM research, and async backend infrastructure.",
  },
};

const THEME_INIT = `
(function(){
  try {
    var saved = localStorage.getItem('hs-theme');
    var preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    var next = saved === 'light' || saved === 'dark' ? saved : preferred;
    document.documentElement.setAttribute('data-theme', next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#fafaf8' : '#0a0b0d');
  } catch (e) {}
})();
`.trim();

export default function RootLayout({ children }: { children: ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0a0b0d" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {gaId ? (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="gtag" strategy="afterInteractive">
              {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { send_page_view: false });
              `.trim()}
            </Script>
            <Analytics gaId={gaId} />
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
