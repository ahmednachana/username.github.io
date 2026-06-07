import type { Metadata } from "next";
import { Geist, Geist_Mono, Cairo } from "next/font/google";
import "./globals.css";
import AppProviders from "@/components/providers/AppProviders";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

import { BRAND_LOGO, BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants/brand";

export const metadata: Metadata = {
  title: "AY CYBER OS | Protect • Analyze • Secure",
  description:
    "AY CYBER OS — integrated cyber security platform: URL/QR/file scanning, AY Browser, account recovery, threat map, social scanner & full audit trail.",
  keywords: ["AY CYBER OS", "AY Cyber Shield", "cybersecurity", "VirusTotal", "AY Browser", "safe browsing"],
  icons: { icon: BRAND_LOGO, apple: BRAND_LOGO },
  openGraph: {
    title: BRAND_NAME,
    description: BRAND_TAGLINE,
    images: [{ url: BRAND_LOGO, alt: BRAND_NAME }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark" className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable}`}>
      <body className="animated-gradient cyber-grid min-h-screen antialiased font-[family-name:var(--font-geist-sans)] [dir=rtl]:font-[family-name:var(--font-cairo)]">
        <AppProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
