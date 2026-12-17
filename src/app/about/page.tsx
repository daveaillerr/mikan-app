import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mikan — Never Miss a Drop. The problem, mission, vision, and project facts for the clutter-free Android classroom prototype.",
  openGraph: {
    title: `About ${SITE.name} — ${SITE.tagline}`,
    description:
      "A fast, clutter-free pocket classroom built for weak campus connections. Solo Android prototype by Dave Aillerr Rivas.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
