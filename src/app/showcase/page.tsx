import type { Metadata } from "next";
import { FeaturesList } from "@/components/FeaturesList";
import { SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Mikan's pocket classroom features: Google sign-in, 6-character join codes, clean class feed, urgent alerts, file caching, photo submissions, grading, and sharing.",
  openGraph: {
    title: `Features | ${SITE.name}`,
    description:
      "All Mikan classroom features for students and teachers, with status, roles, and implementation details.",
    type: "website",
  },
};

export default function ShowcasePage() {
  return <FeaturesList />;
}
