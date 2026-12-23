import type { Metadata } from "next";
import { CvView } from "@/components/CvView";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Currículum Vitae de ${profile.fullName} — ${profile.headline}.`,
};

export default function CvPage() {
  return <CvView />;
}
