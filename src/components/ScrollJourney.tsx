"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChatNoiseSection } from "@/components/ChatNoiseSection";
import { CleanFeedSection } from "@/components/CleanFeedSection";
import { UrgentPinnedSection } from "@/components/UrgentPinnedSection";
import { SubmittedGradedSection } from "@/components/SubmittedGradedSection";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollJourney() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Continuous background warming from cream -> warm citrus -> cream
        gsap
          .timeline({
            scrollTrigger: {
              trigger: container.current,
              start: "top 60%",
              end: "bottom bottom",
              scrub: true,
            },
          })
          .to(container.current, { backgroundColor: "#FFEBD9", ease: "none" })
          .to(container.current, { backgroundColor: "#FFE2C8", ease: "none" })
          .to(container.current, { backgroundColor: "#FFFBF7", ease: "none" });
      });

      const onLoad = () => ScrollTrigger.refresh();
      if (document.readyState === "complete") {
        ScrollTrigger.refresh();
      } else {
        window.addEventListener("load", onLoad, { once: true });
      }

      return () => {
        window.removeEventListener("load", onLoad);
        mm.revert();
      };
    },
    { scope: container }
  );

  return (
    <div ref={container} className="relative z-0 bg-[#FFFBF7] transition-none">
      {/* 1. Chat noise */}
      <ChatNoiseSection />

      {/* 2. Tidy feed */}
      <CleanFeedSection />

      {/* 3. Urgent posts stay pinned */}
      <UrgentPinnedSection />

      {/* 4. Submitted becomes graded */}
      <SubmittedGradedSection />

      {/* 5. Closing CTA */}
      <ClosingCtaSection />
    </div>
  );
}
