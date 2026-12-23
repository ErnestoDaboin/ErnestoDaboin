import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = `${profile.website}/`;
const ogImageUrl = `${profile.website}/og-image.png`;
const siteTitle = `${profile.shortName} · ${profile.headline}`;

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.summary,
  applicationName: profile.shortName,
  keywords: [
    "Ernesto Daboin",
    "Ernesto Roy Daboin González",
    "Ingeniero en Informática",
    "Desarrollador Full-Stack",
    "Full-Stack Developer",
    "Informatics Engineer",
    "Laravel",
    "Next.js",
    "NestJS",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "Caracas",
    "Venezuela",
  ],
  authors: [{ name: profile.fullName, url: profile.github }],
  creator: profile.fullName,
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    url: siteUrl,
    title: siteTitle,
    description: profile.summary,
    siteName: profile.shortName,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${profile.fullName} — ${profile.headline}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: profile.summary,
    images: [ogImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-200">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
