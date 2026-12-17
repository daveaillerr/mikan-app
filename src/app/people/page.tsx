import type { Metadata } from "next";
import { PeopleContent } from "@/components/PeopleContent";
import { SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "People & Roles",
  description:
    "How Mikan separates Teacher, Student, and Solo Developer capabilities — one-time role onboarding, class management, submissions, and grading.",
  openGraph: {
    title: `People & Roles | ${SITE.name}`,
    description:
      "Clear separation of Teacher, Student, and Solo Developer roles in Mikan.",
    type: "website",
  },
};

export default function PeoplePage() {
  return <PeopleContent />;
}
