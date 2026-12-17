import { Hero } from "@/components/Hero";
import { ClassroomSection } from "@/components/ClassroomSection";
import { DashFieldCanvas } from "@/components/DashFieldCanvas";
import { ScrollJourney } from "@/components/ScrollJourney";

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip bg-[#FFFBF7]">
      <Hero />

      <ClassroomSection />

      <DashFieldCanvas />

      {/* Scroll-driven feature beats */}
      <ScrollJourney />
    </div>
  );
}
