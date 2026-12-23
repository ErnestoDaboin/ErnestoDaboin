import type { Metadata } from "next";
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

const siteTitle = `${profile.shortName} · ${profile.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${profile.website}/`),
  title: {
    default: siteTitle,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.summary,
  keywords: [
    "Ernesto Daboin",
    "Ingeniero en Informática",
    "Desarrollador Full-Stack",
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
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: `${profile.website}/`,
    title: siteTitle,
    description: profile.summary,
    siteName: profile.shortName,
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
