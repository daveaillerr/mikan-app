"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ChatNoiseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Phase 1: Entrance scrub (settled when top reaches 15%)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 48%",
            scrub: true,
          },
        });

        // 1. Band stretches open
        tl.from(
          ".cn-band",
          {
            scaleX: 0.78,
            opacity: 0.25,
            transformOrigin: "left center",
            duration: 0.35,
            ease: "none",
          },
          0
        );

        // 2. Chat bubbles drop in one by one, pushing stack & covering "Due Friday"
        tl.from(
          ".cn-bubble-1",
          { y: -42, opacity: 0, duration: 0.2, ease: "none" },
          0.12
        )
          .from(
            ".cn-bubble-2",
            { y: -48, opacity: 0, duration: 0.2, ease: "none" },
            0.22
          )
          .to(".cn-bubble-1", { y: 4, duration: 0.15, ease: "none" }, 0.25)
          .from(
            ".cn-bubble-3",
            { y: -52, opacity: 0, duration: 0.2, ease: "none" },
            0.34
          )
          .to(".cn-bubble-2", { y: 3, duration: 0.15, ease: "none" }, 0.36)
          .from(
            ".cn-bubble-4",
            { y: -54, opacity: 0, duration: 0.2, ease: "none" },
            0.46
          )
          .to(".cn-due-note", { opacity: 0, scale: 0.9, duration: 0.2, ease: "none" }, 0.42);

        // 3. "!" badge pops and shakes once as note disappears
        tl.fromTo(
          ".cn-badge",
          { scale: 0.2, opacity: 0, rotate: 0 },
          { scale: 1.16, opacity: 1, rotate: -12, duration: 0.14, ease: "none" },
          0.52
        )
          .to(".cn-badge", { rotate: 10, duration: 0.08, ease: "none" }, 0.66)
          .to(".cn-badge", { scale: 1, rotate: 0, duration: 0.08, ease: "none" }, 0.74);

        // 4. Cat rises from behind the bottom of the band and tilts head
        tl.from(
          ".cn-cat",
          { y: 68, opacity: 0, rotate: -6, duration: 0.35, ease: "none" },
          0.45
        );

        // 5. Headline & text reveal line by line
        tl.from(
          ".cn-line",
          { y: 20, opacity: 0, stagger: 0.1, duration: 0.24, ease: "none" },
          0.52
        );

        // Phase 2: Continued scroll drift (bubbles & cat at different speeds)
        const driftTrigger = {
          trigger: sectionRef.current,
          start: "top 15%",
          end: "bottom top",
          scrub: true,
        };

        gsap.to(".cn-bubbles-wrap", {
          y: -18,
          ease: "none",
          scrollTrigger: driftTrigger,
        });

        gsap.to(".cn-cat", {
          y: -30,
          ease: "none",
          scrollTrigger: driftTrigger,
        });

        gsap.to(".cn-blobs", {
          y: 18,
          x: -10,
          ease: "none",
          scrollTrigger: driftTrigger,
        });
      });

      // Under reduced motion, ensure deadline note stays hidden in settled state
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".cn-due-note", { opacity: 0 });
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
        {/* Wide soft peach band (~82% page width on desktop) with organic edges fading right */}
        <div className="cn-band relative mx-auto w-full lg:w-[82%]">
          <svg
            viewBox="0 0 1200 380"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="cnBandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFE6D2" />
                <stop offset="62%" stopColor="#FFEFE2" />
                <stop offset="100%" stopColor="#FFFBF7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M28 46 C180 14, 380 28, 600 22 C830 16, 1020 42, 1180 34 L1180 344 C980 364, 720 348, 490 356 C270 364, 110 352, 24 334 C-6 240, 2 128, 28 46 Z"
              fill="url(#cnBandGrad)"
            />
          </svg>

          {/* Small peach blobs near the right edge */}
          <svg
            viewBox="0 0 120 160"
            fill="none"
            aria-hidden="true"
            className="cn-blobs pointer-events-none absolute right-2 top-6 hidden h-28 w-24 lg:block"
          >
            <circle cx="72" cy="34" r="14" fill="#FFE3CC" />
            <ellipse cx="96" cy="84" rx="18" ry="12" transform="rotate(-14 96 84)" fill="#FFD8BA" />
            <circle cx="56" cy="118" r="9" fill="#FFE8D6" />
          </svg>

          {/* Content inside the band: art left (clipped at bottom), text right */}
          <div className="relative z-10 grid items-center gap-8 px-4 pt-8 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pt-10">
            {/* Left half: Bubbles + peeking cat (clipped by bottom of band) */}
            <div className="relative flex h-[280px] items-end justify-center overflow-hidden sm:h-[320px] lg:col-span-6 lg:justify-start">
              {/* Deadline note behind bubbles (covered as bubbles pile up) */}
              <div
                aria-hidden="true"
                className="cn-due-note absolute left-8 bottom-24 z-0 rounded-lg bg-[#FFFDF9] px-3 py-1.5 text-xs font-bold text-[#D1480F] shadow-sm sm:left-14"
              >
                Due Friday
              </div>

              {/* Stack of 4 overlapping chat bubbles + orange "!" badge */}
              <div
                aria-hidden="true"
                className="cn-bubbles-wrap relative z-10 mb-6 mr-20 flex w-[210px] flex-col items-start sm:mr-28 sm:w-[240px]"
              >
                {/* Orange "!" badge */}
                <div className="cn-badge relative z-30 -mb-3 ml-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B2C] text-sm font-extrabold text-white shadow-sm">
                  !
                </div>

                {/* Bubble 1 (back, grey-brown) */}
                <div className="cn-bubble-1 relative z-10 w-[88%] rounded-2xl bg-[#CFC1B7] px-4 py-3 shadow-xs">
                  <div className="h-2 w-4/5 rounded-full bg-[#B4A498]" />
                  <div className="mt-1.5 h-2 w-3/5 rounded-full bg-[#B4A498]" />
                </div>

                {/* Bubble 2 (mid-back, warm grey) */}
                <div className="cn-bubble-2 relative z-15 -mt-2 ml-4 w-[90%] rounded-2xl bg-[#E2D6CE] px-4 py-3 shadow-xs">
                  <div className="h-2 w-5/6 rounded-full bg-[#C2B4AA]" />
                  <div className="mt-1.5 h-2 w-2/3 rounded-full bg-[#C2B4AA]" />
                </div>

                {/* Bubble 3 (mid-front, cream) */}
                <div className="cn-bubble-3 relative z-20 -mt-2 w-[92%] rounded-2xl bg-[#FAF6F2] px-4 py-3 shadow-sm">
                  <div className="h-2 w-4/5 rounded-full bg-[#D5CBC3]" />
                  <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#D5CBC3]" />
                </div>

                {/* Bubble 4 (front, crisp white) */}
                <div className="cn-bubble-4 relative z-25 -mt-2 ml-3 w-[94%] rounded-2xl bg-[#FFFFFF] px-4 py-3.5 shadow-md">
                  <div className="h-2 w-5/6 rounded-full bg-[#D9D1CB]" />
                  <div className="mt-1.5 h-2 w-2/3 rounded-full bg-[#D9D1CB]" />
                </div>
              </div>

              {/* Peeking cat overlapping bubbles, lower body clipped by bottom of band */}
              <div className="cn-cat relative z-30 -ml-24 -mb-14 shrink-0 sm:-ml-28 sm:-mb-16">
                <Image
                  src="/pose-c.png"
                  alt="Mikan the cat peeking beside overlapping chat bubbles with a question mark"
                  width={405}
                  height={453}
                  className="h-[225px] w-auto object-contain sm:h-[260px]"
                />
              </div>
            </div>

            {/* Right half: left-aligned, vertically centered headline + 2-line copy */}
            <div className="flex flex-col items-start pb-10 text-left lg:col-span-6 lg:pb-10">
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1E1B18] sm:text-5xl">
                <span className="cn-line block">Chat noise</span>
                <span className="cn-line block">buries deadlines</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6E655F] sm:text-lg">
                <span className="cn-line block">Important announcements</span>
                <span className="cn-line block">get lost in endless messages.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
