import { PortfolioView } from "@/components/PortfolioView";
import { profile } from "@/data/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.shortName,
  jobTitle: profile.headline,
  description: profile.summary,
  url: `${profile.website}/`,
  image: `${profile.website}/og-image.png`,
  email: profile.email,
  sameAs: [profile.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Caracas",
    addressCountry: "VE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Alejandro de Humboldt",
  },
  knowsAbout: [
    "Full-Stack Development",
    "Laravel",
    "PHP",
    "Next.js",
    "React",
    "NestJS",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "RESTful APIs",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioView />
    </>
  );
}
