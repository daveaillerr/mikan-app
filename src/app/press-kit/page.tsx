import type { Metadata } from "next";
import { PressKitContent } from "@/components/PressKitContent";
import { SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Verbatim descriptions, brand color tokens, typography, mascot assets, and usage rules for Mikan.",
  openGraph: {
    title: `Press Kit | ${SITE.name}`,
    description:
      "Media & resources for Mikan — verbatim copy, brand colors, typography, and downloadable assets.",
    type: "website",
  },
};

export default function PressKitPage() {
  return <PressKitContent />;
}
