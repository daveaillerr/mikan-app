"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SubmittedGradedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradeNumRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 48%",
            scrub: true,
          },
        });

        // Band stretches open
        tl.from(
          ".sg-band",
          {
            scaleX: 0.78,
            opacity: 0.25,
            transformOrigin: "right center",
            duration: 0.3,
            ease: "none",
          },
          0
        );

        // 1. "Submitted" page flies in and flips over to become the Grade panel
        tl.fromTo(
          ".sg-submitted-face",
          { x: -60, y: -32, rotateY: 0, opacity: 0.9 },
          { x: 0, y: 0, rotateY: 90, opacity: 0, duration: 0.26, ease: "none" },
          0.08
        ).fromTo(
          ".sg-grade-panel",
          { rotateY: -90, opacity: 0, rotate: 2 },
          { rotateY: 0, opacity: 1, rotate: 4, duration: 0.28, ease: "none" },
          0.26
        );

        // 2. Number counts up 0 -> 95, then hand-drawn circle draws around it
        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: 95,
            duration: 0.32,
            ease: "none",
            onUpdate: () => {
              if (gradeNumRef.current) {
                gradeNumRef.current.textContent = `${Math.round(counter.val)}`;
              }
            },
          },
          0.38
        );

        const circle = sectionRef.current?.querySelector<SVGPathElement>(".sg-circle-path");
        if (circle) {
          const len = circle.getTotalLength();
          gsap.set(circle, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(circle, { strokeDashoffset: 0, duration: 0.26, ease: "none" }, 0.62);
        }

        // 3. "Demo data" appears, cat springs up & confetti dots burst
        tl.from(".sg-demo-label", { y: 8, opacity: 0, duration: 0.16, ease: "none" }, 0.72)
          .from(
            ".sg-cat",
            { y: 52, scale: 0.88, opacity: 0, duration: 0.28, ease: "none" },
            0.58
          )
          .from(
            ".sg-confetti",
            { scale: 0, opacity: 0, stagger: 0.04, duration: 0.18, ease: "none" },
            0.74
          )
          .from(
            ".sg-line",
            { y: 20, opacity: 0, stagger: 0.1, duration: 0.24, ease: "none" },
            0.35
          );

        // Differential drift on continued scroll
        gsap.to(".sg-art-wrap", {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 15%",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".sg-submitted-face", { opacity: 0 });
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
        {/* Wide soft peach band (staggered right, ~82% width) */}
        <div className="sg-band relative w-full lg:ml-auto lg:w-[82%]">
          <svg
            viewBox="0 0 1200 380"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="sgBandGrad" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#FFE6D2" />
                <stop offset="70%" stopColor="#FFEFE2" />
                <stop offset="100%" stopColor="#FFF5EC" />
              </linearGradient>
            </defs>
            <path
              d="M20 42 C210 18, 460 32, 700 24 C920 16, 1080 34, 1178 44 C1198 140, 1196 250, 1172 338 C1010 356, 780 346, 540 356 C310 366, 130 348, 22 336 C-2 238, 0 132, 20 42 Z"
              fill="url(#sgBandGrad)"
            />
          </svg>

          <div className="relative z-10 grid items-center gap-10 px-6 py-10 md:px-12 lg:grid-cols-12 lg:gap-10">
            {/* Art first on phones, right on desktop */}
            <div className="sg-art-wrap relative order-1 flex items-center justify-center gap-3 lg:order-2 lg:col-span-6 lg:justify-end">
              <div
                role="img"
                aria-label="Grade panel showing 95 (demo data) beside happy Mikan the cat"
                className="relative flex items-end gap-2 sm:gap-4"
              >
                {/* Confetti dots */}
                <span aria-hidden="true" className="sg-confetti absolute -top-4 left-12 h-2.5 w-2.5 rounded-full bg-[#FF6B2C]" />
                <span aria-hidden="true" className="sg-confetti absolute -top-6 left-36 h-2 w-2 rounded-full bg-[#2E9E6B]" />
                <span aria-hidden="true" className="sg-confetti absolute top-2 right-16 h-2.5 w-2.5 rounded-full bg-[#D9820B]" />
                <span aria-hidden="true" className="sg-confetti absolute -top-3 right-4 h-2 w-2 rounded-full bg-[#FF6B2C]" />

                {/* Flipping Submitted -> Grade panel */}
                <div className="relative [perspective:900px]">
                  {/* Incoming "Submitted" page face */}
                  <div
                    aria-hidden="true"
                    className="sg-submitted-face pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center rounded-2xl border border-[#F3DFD0] bg-[#FFFFFF] p-6 text-center shadow-md"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E9E6B]">
                      Submitted
                    </span>
                    <div className="mt-2 h-2 w-16 rounded-full bg-[#E6E0DA]" />
                  </div>

                  {/* Settled tilted Grade panel */}
                  <div className="sg-grade-panel relative z-10 flex w-[185px] rotate-[4deg] flex-col items-center rounded-2xl bg-[#FFFFFF] px-6 py-6 text-center shadow-[0_18px_38px_rgba(30,27,24,0.09)] sm:w-[210px]">
                    <span className="text-sm font-bold text-[#6E655F]">Grade</span>

                    <div className="relative mt-2 flex h-24 w-28 items-center justify-center">
                      <svg
                        viewBox="0 0 120 96"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <path
                          className="sg-circle-path"
                          d="M64 10 C96 8, 114 28, 110 52 C106 78, 76 88, 46 84 C16 80, 6 58, 12 36 C18 16, 44 12, 74 16"
                          stroke="#FF6B2C"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span
                        ref={gradeNumRef}
                        className="font-mono text-5xl font-extrabold tabular-nums text-[#FF6B2C]"
                      >
                        95
                      </span>
                    </div>

                    <span className="sg-demo-label mt-1 text-[11px] font-medium text-[#6E655F]">
                      Demo data
                    </span>
                  </div>
                </div>

                {/* Happy sitting cat beside the panel */}
                <div className="sg-cat relative -ml-4 shrink-0">
                  <Image
                    src="/pose-happy.png"
                    alt=""
                    width={370}
                    height={410}
                    className="h-[165px] w-auto object-contain sm:h-[195px]"
                  />
                </div>
              </div>
            </div>

            {/* Text second on phones, left on desktop */}
            <div className="order-2 flex flex-col items-start text-left lg:order-1 lg:col-span-6">
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1E1B18] sm:text-5xl">
                <span className="sg-line block">Submitted</span>
                <span className="sg-line block">becomes graded</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6E655F] sm:text-lg">
                <span className="sg-line block">Turn in with confidence,</span>
                <span className="sg-line block">see your results.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
