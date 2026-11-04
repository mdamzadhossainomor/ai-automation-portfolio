import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/preloader";
import ScrollFx from "@/components/scroll-fx";
import SiteBg from "@/components/site-bg";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Sadia Tusnia Tinny | AI Automation Expert",
    template: "%s | Sadia Tusnia Tinny",
  },
  description:
    "AI Automation Expert - Transforming Businesses Through AI-Powered Automation",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%237c5cff'/%3E%3Ctext x='32' y='42' font-size='28' font-family='sans-serif' font-weight='700' fill='%23fff' text-anchor='middle'%3EST%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07070d",
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="js-flag"
          strategy="beforeInteractive"
        >{`document.documentElement.classList.add('js')`}</Script>
      </head>
      <body className={`${inter.variable} ${sora.variable} font-sans`}>
        <SiteBg />
        <Preloader />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ScrollFx />
      </body>
    </html>
  );
}
