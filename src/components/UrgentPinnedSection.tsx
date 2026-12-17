"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function UrgentPinnedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop & mobile: scrub reveal as section enters bottom -> reaches middle (no pin gaps)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 48%",
            scrub: true,
          },
        });

        // 1. Toggle effect turns plain post urgent & faded posts scroll past beneath
        tl.fromTo(
          ".up-toggle-dot",
          { backgroundColor: "#D5CBC3", scale: 0.7 },
          { backgroundColor: "#FF6B2C", scale: 1.15, duration: 0.14, ease: "none" },
          0
        )
          .to(".up-faded-1", { y: 42, opacity: 0, duration: 0.45, ease: "none" }, 0.08)
          .to(".up-faded-2", { y: 64, opacity: 0, duration: 0.45, ease: "none" }, 0.08)
          // 2. Banner lifts & grows into place; pushpin stamps in
          .fromTo(
            ".up-banner",
            { y: 26, scale: 0.92, borderColor: "#E6E0DA" },
            { y: 0, scale: 1, borderColor: "#FF6B2C", duration: 0.3, ease: "none" },
            0.12
          )
          .fromTo(
            ".up-pin",
            { y: -22, scale: 1.5, opacity: 0, rotate: -18 },
            { y: 0, scale: 1, opacity: 1, rotate: 0, duration: 0.2, ease: "none" },
            0.32
          )
          // 4. Cat rises from behind banner & paws grip top edge; burst strokes draw
          .fromTo(
            ".up-cat",
            { y: 78, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.32, ease: "none" },
            0.44
          )
          .fromTo(
            ".up-paws",
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.2, ease: "none" },
            0.58
          )
          .from(
            ".up-line",
            { y: 20, opacity: 0, stagger: 0.1, duration: 0.26, ease: "none" },
            0.38
          );

        gsap.utils.toArray<SVGPathElement>(".up-burst").forEach((path, i) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(path, { strokeDashoffset: 0, duration: 0.16, ease: "none" }, 0.68 + i * 0.04);
        });

        // Band & art drift at different speeds on continued scroll
        gsap.to(".up-art-wrap", {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 48%",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Reduced motion: settled layout with faded posts hidden
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".up-faded-1", ".up-faded-2"], { opacity: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-3 md:py-6"
    >
      <div className="mx-auto w-full max-w-[1620px] px-6 md:px-10">
        {/* Wide soft peach band (staggered left, ~82% width) */}
        <div className="up-band relative w-full lg:w-[82%]">
          <svg
            viewBox="0 0 1200 380"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="upBandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFE6D2" />
                <stop offset="65%" stopColor="#FFEFE2" />
                <stop offset="100%" stopColor="#FFFBF7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M26 42 C190 16, 420 26, 650 22 C870 18, 1050 40, 1182 36 L1182 342 C990 360, 740 348, 500 356 C270 364, 110 350, 22 334 C-4 242, 0 132, 26 42 Z"
              fill="url(#upBandGrad)"
            />
          </svg>

          <div className="relative z-10 grid items-center gap-10 px-6 py-10 md:px-12 lg:grid-cols-12 lg:gap-10">
            {/* Left: Cat peeking over the urgent banner + faded posts beneath */}
            <div className="up-art-wrap relative flex w-full min-w-0 flex-col items-center justify-end pt-20 lg:col-span-6 lg:items-start">
              {/* Faded posts that scroll past beneath during pin */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex flex-col items-center gap-2 lg:items-start lg:pl-4"
              >
                <div className="up-faded-1 w-[82%] max-w-[340px] rounded-xl bg-[#FFFFFF]/70 px-4 py-2 text-xs text-[#6E655F]">
                  Lecture Slides — Chapter 3
                </div>
                <div className="up-faded-2 w-[78%] max-w-[320px] rounded-xl bg-[#FFFFFF]/60 px-4 py-2 text-xs text-[#6E655F]">
                  Lab Exercise 4 — Due Friday
                </div>
              </div>

              <div
                role="img"
                aria-label="Mikan the cat peeking over a pinned Urgent: Exam Schedule Update banner"
                className="relative w-full max-w-[410px]"
              >
                {/* Burst strokes at upper left */}
                <svg
                  viewBox="0 0 64 56"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-6 z-20 h-12 w-14 sm:left-10"
                >
                  <path
                    className="up-burst"
                    d="M34 38 L14 26"
                    stroke="#FF6B2C"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    className="up-burst"
                    d="M38 26 L22 10"
                    stroke="#FF6B2C"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    className="up-burst"
                    d="M46 22 L42 4"
                    stroke="#FF6B2C"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Cat clipped from chest down behind the banner */}
                <div className="pointer-events-none relative z-0 mx-auto h-[96px] w-[170px] overflow-hidden">
                  <Image
                    src="/pose-b.png"
                    alt=""
                    width={349}
                    height={458}
                    className="up-cat h-[195px] w-auto max-w-none object-contain mx-auto"
                  />
                </div>

                {/* Urgent banner */}
                <div className="up-banner relative z-10 flex items-center gap-3.5 rounded-2xl border-2 border-[#FF6B2C] bg-[#FFFFFF] px-4 py-4 shadow-[0_16px_34px_rgba(30,27,24,0.09)]">
                  {/* Small paws gripping the top edge */}
                  <div
                    aria-hidden="true"
                    className="up-paws pointer-events-none absolute -top-2.5 left-1/2 flex -translate-x-1/2 gap-16"
                  >
                    <span className="h-4 w-5 rounded-full border-2 border-[#5A2D12] bg-[#FF9A3E]" />
                    <span className="h-4 w-5 rounded-full border-2 border-[#5A2D12] bg-[#FF9A3E]" />
                  </div>

                  {/* Red pushpin + toggle dot */}
                  <div className="up-pin relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E6]">
                    <span className="up-toggle-dot absolute -left-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FF6B2C]" />
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <circle cx="12" cy="8" r="4.5" fill="#D9383A" />
                      <path d="M12 12.5 L12 20" stroke="#6E655F" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1 text-left">
                    <p className="truncate text-sm font-extrabold text-[#1E1B18] sm:text-base">
                      Urgent: Exam Schedule Update
                    </p>
                    <p className="truncate text-xs text-[#6E655F] sm:text-sm">
                      Please check the new schedule.
                    </p>
                  </div>

                  <ChevronRight className="h-5 w-5 shrink-0 text-[#FF6B2C]" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Right: Headline & copy */}
            <div className="flex flex-col items-start text-left lg:col-span-6 lg:pl-6">
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1E1B18] sm:text-5xl">
                <span className="up-line block">Urgent posts</span>
                <span className="up-line block">stay pinned</span>
              </h2>
              <p className="up-line mt-4 text-base leading-relaxed text-[#6E655F] sm:text-lg">
                Never miss what matters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
