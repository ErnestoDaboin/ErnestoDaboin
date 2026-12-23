import type { Metadata } from "next";
import { CvView } from "@/components/CvView";
import { profile, uiCopy } from "@/data/profile";

const cvTitle = uiCopy.es.meta.cvTitle;
const cvDescription = `Currículum Vitae de ${profile.fullName} — ${profile.headline}. Versión imprimible en 1 página tamaño Carta (ES / EN).`;
const ogImageUrl = `${profile.website}/og-image.png`;

export const metadata: Metadata = {
  title: {
    absolute: cvTitle,
  },
  description: cvDescription,
  alternates: {
    canonical: profile.cvUrl,
  },
  openGraph: {
    type: "profile",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    url: profile.cvUrl,
    title: cvTitle,
    description: cvDescription,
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
    title: cvTitle,
    description: cvDescription,
    images: [ogImageUrl],
  },
};

export default function CvPage() {
  return <CvView />;
}
