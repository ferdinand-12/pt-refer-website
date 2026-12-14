import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const siteUrl = "https://ptrefer.com";
const title = "Pt.ReFer — Mitra Teknologi Anda";
const description =
  "Pt.ReFer membantu bisnis membangun dan berkembang melalui perangkat lunak, aplikasi mobile, desain UI/UX, dan infrastruktur teknologi.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,

  verification: {
    google: "8ZI_pOeqDMYfD7kGYy2TH4fA3rqaRHE3XtEqDC9moAs",
  },

  keywords: [
    "Pt.ReFer",
    "software development",
    "mobile development",
    "UI/UX design",
    "network infrastructure",
    "technology partner",
    "Indonesia software company",
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Pt.ReFer",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Pt.ReFer — Mitra Teknologi Anda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-cover.svg"],
  },
  icons: {
    icon: [
      { url: "/logo/Logo Pt.ReFer.png", type: "image/png" },
    ],
    shortcut: "/logo/Logo Pt.ReFer.png",
    apple: "/logo/Logo Pt.ReFer.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="bg-deep-black text-warm-white antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
