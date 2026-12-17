"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FileText, Megaphone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CleanFeedSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

        // 2. Band stretches open & panel swings to final -5deg tilt
        tl.from(
          ".cf-band",
          {
            scaleX: 0.78,
            opacity: 0.25,
            transformOrigin: "right center",
            duration: 0.35,
            ease: "none",
          },
          0
        ).fromTo(
          ".cf-panel",
          { y: 38, rotate: -12, opacity: 0 },
          { y: 0, rotate: -5, opacity: 1, duration: 0.38, ease: "none" },
          0.08
        );

        // 3. Rows arrive out of order (row 3 -> row 1 -> row 2), then sort into 1, 2, 3
        tl.fromTo(
          ".cf-row-3",
          { y: -96, opacity: 0 },
          { y: -84, opacity: 1, duration: 0.16, ease: "none" },
          0.22
        )
          .fromTo(
            ".cf-row-1",
            { y: 36, opacity: 0 },
            { y: 42, opacity: 1, duration: 0.16, ease: "none" },
            0.28
          )
          .fromTo(
            ".cf-row-2",
            { y: 36, opacity: 0 },
            { y: 42, opacity: 1, duration: 0.16, ease: "none" },
            0.34
          )
          // Sort into final order: Announcement, Exercise, Materials
          .to(".cf-row-1", { y: 0, duration: 0.2, ease: "none" }, 0.48)
          .to(".cf-row-2", { y: 0, duration: 0.2, ease: "none" }, 0.48)
          .to(".cf-row-3", { y: 0, duration: 0.2, ease: "none" }, 0.48);

        // 4. Each icon pops as its row lands, then burst strokes draw
        tl.fromTo(
          ".cf-icon-3",
          { scale: 0.2 },
          { scale: 1, duration: 0.14, ease: "none" },
          0.32
        )
          .fromTo(
            ".cf-icon-1",
            { scale: 0.2 },
            { scale: 1, duration: 0.14, ease: "none" },
            0.38
          )
          .fromTo(
            ".cf-icon-2",
            { scale: 0.2 },
            { scale: 1, duration: 0.14, ease: "none" },
            0.44
          );

        gsap.utils.toArray<SVGPathElement>(".cf-burst").forEach((path, i) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(
            path,
            { strokeDashoffset: 0, duration: 0.14, ease: "none" },
            0.64 + i * 0.04
          );
        });

        // 5. Headline & text reveal line by line
        tl.from(
          ".cf-line",
          { y: 20, opacity: 0, stagger: 0.1, duration: 0.24, ease: "none" },
          0.42
        );

        // Slight parallax between panel and band on continued scroll
        const driftTrigger = {
          trigger: sectionRef.current,
          start: "top 15%",
          end: "bottom top",
          scrub: true,
        };

        gsap.to(".cf-panel-wrap", {
          y: -24,
          ease: "none",
          scrollTrigger: driftTrigger,
        });

        gsap.to(".cf-circle-left", {
          y: 18,
          ease: "none",
          scrollTrigger: driftTrigger,
        });
      });

      // 1. Desktop-only hand-off: copies of chat bubbles shrink & travel down into the feed rows
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const handoffTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "top 30%",
            scrub: true,
          },
        });

        handoffTl
          .fromTo(
            ".cf-handoff-1",
            { x: -340, y: -230, scale: 1.25, opacity: 0.85 },
            { x: 0, y: 110, scale: 0.55, opacity: 0, duration: 0.7, ease: "none" },
            0
          )
          .fromTo(
            ".cf-handoff-2",
            { x: -320, y: -200, scale: 1.25, opacity: 0.85 },
            { x: 0, y: 155, scale: 0.55, opacity: 0, duration: 0.7, ease: "none" },
            0.08
          )
          .fromTo(
            ".cf-handoff-3",
            { x: -330, y: -170, scale: 1.25, opacity: 0.85 },
            { x: 0, y: 200, scale: 0.55, opacity: 0, duration: 0.7, ease: "none" },
            0.16
          );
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
        <div className="relative lg:ml-auto lg:w-[82%]">
          {/* Small peach circle left of the band */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
            className="cf-circle-left pointer-events-none absolute -left-10 top-1/2 hidden h-10 w-10 -translate-y-1/2 lg:block"
          >
            <circle cx="24" cy="24" r="14" fill="#FFE0C8" />
          </svg>

          {/* Wide soft peach band with organic edges */}
          <div className="cf-band relative w-full">
            <svg
              viewBox="0 0 1200 380"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="cfBandGrad" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0%" stopColor="#FFE6D2" />
                  <stop offset="70%" stopColor="#FFEFE2" />
                  <stop offset="100%" stopColor="#FFF5EC" />
                </linearGradient>
              </defs>
              <path
                d="M20 42 C210 18, 460 32, 700 24 C920 16, 1080 34, 1178 44 C1198 140, 1196 250, 1172 338 C1010 356, 780 346, 540 356 C310 366, 130 348, 22 336 C-2 238, 0 132, 20 42 Z"
                fill="url(#cfBandGrad)"
              />
            </svg>

            {/* Content inside the band: text left, Class Feed panel right */}
            <div className="relative z-10 grid items-center gap-8 px-6 pt-10 md:px-12 lg:grid-cols-12 lg:gap-10">
              {/* Left side: left-aligned headline & copy */}
              <div className="flex flex-col items-start pb-4 text-left lg:col-span-6 lg:pb-10">
                <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1E1B18] sm:text-5xl">
                  <span className="cf-line block">Sorted into</span>
                  <span className="cf-line block">one clean feed</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#6E655F] sm:text-lg">
                  <span className="cf-line block">Find what you need,</span>
                  <span className="cf-line block">all in one place.</span>
                </p>
              </div>

              {/* Right side: Class Feed panel overlapping top & cropped at bottom of band */}
              <div className="cf-panel-wrap relative flex justify-center lg:col-span-6 lg:justify-end">
                {/* Desktop-only hand-off bubble copies */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-24 top-0 z-30 hidden flex-col gap-2 md:flex"
                >
                  <div className="cf-handoff-1 h-7 w-32 rounded-xl bg-[#CFC1B7] opacity-0 shadow-xs" />
                  <div className="cf-handoff-2 h-7 w-36 rounded-xl bg-[#E2D6CE] opacity-0 shadow-xs" />
                  <div className="cf-handoff-3 h-7 w-32 rounded-xl bg-[#FFFFFF] opacity-0 shadow-sm" />
                </div>

                {/* Clip bottom cleanly at band edge while allowing top overlap + burst strokes */}
                <div className="relative -mt-10 h-[242px] w-full max-w-[380px] overflow-hidden px-4 pt-6 sm:h-[252px] lg:-mt-12 lg:mr-6">
                  {/* Three short orange burst strokes at panel top-right */}
                  <svg
                    viewBox="0 0 64 56"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 top-1 z-20 h-12 w-14"
                  >
                    <path
                      className="cf-burst"
                      d="M12 22 L24 8"
                      stroke="#FF6B2C"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      className="cf-burst"
                      d="M22 30 L42 20"
                      stroke="#FF6B2C"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      className="cf-burst"
                      d="M26 42 L44 39"
                      stroke="#FF6B2C"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Tilted Class Feed panel */}
                  <div
                    role="img"
                    aria-label="Demo Class Feed illustration showing Announcement, Exercise: Chapter 5, and Materials: Lecture Slides"
                    className="cf-panel relative z-10 w-full -rotate-[5deg] overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-[0_18px_40px_rgba(30,27,24,0.1)]"
                  >
                    {/* Light beige header strip */}
                    <div className="flex items-center gap-2.5 bg-[#F7EFE8] px-4 py-3">
                      <Megaphone
                        className="h-4 w-4 text-[#D1480F]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold text-[#1E1B18]">
                        Class Feed
                      </span>
                    </div>

                    {/* Feed rows with thin separators */}
                    <div className="divide-y divide-[#EFE7E0] px-4 pb-8">
                      <div className="cf-row-1 flex items-center gap-3 py-3.5">
                        <span
                          aria-hidden="true"
                          className="cf-icon-1 h-3 w-3 shrink-0 rounded-full bg-[#FF6B2C]"
                        />
                        <span className="text-sm font-semibold text-[#1E1B18]">
                          Announcement
                        </span>
                      </div>

                      <div className="cf-row-2 flex items-center gap-3 py-3.5">
                        <FileText
                          className="cf-icon-2 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-[#1E1B18]">
                          Exercise: Chapter 5
                        </span>
                      </div>

                      <div className="cf-row-3 flex items-center gap-3 py-3.5">
                        <FileText
                          className="cf-icon-3 h-4 w-4 shrink-0 text-[#2E9E6B]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-[#1E1B18]">
                          Materials: Lecture Slides
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
