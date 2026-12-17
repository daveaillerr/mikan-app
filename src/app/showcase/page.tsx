import type { Metadata } from "next";
import { FEATURES } from "@/data/mikan";
import { ShowcaseFilter } from "@/components/ShowcaseFilter";

export const metadata: Metadata = {
  title: "Features",
  description:
    "All 9 Mikan features: behavior, constraints, stack, source folders, and build status.",
};

export default function ShowcasePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-14">
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          Features ({FEATURES.length})
        </h1>
        <p className="text-base text-[#6E655F]">
          Filter by role, area, or build status. Every feature links to its
          implementation details and source folder.
        </p>
      </div>

      <ShowcaseFilter features={FEATURES} />
    </div>
  );
}
