"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Bell, Eye, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    icon: Bell,
    label: "The problem",
    text: "School portals bury urgent updates, and group chats bury files and deadlines.",
  },
  {
    icon: Rocket,
    label: "The mission",
    text: "A fast, clutter-free classroom that holds up on weak campus connections, so fewer deadlines are missed.",
  },
  {
    icon: Eye,
    label: "The vision",
    text: "A pocket classroom students enjoy opening every day.",
  },
];

export function AboutContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Above-the-fold load entrance (kept readable immediately)
        gsap.from(".ab-hero-rise", {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".ab-mascot", {
          y: 26,
          scale: 0.93,
          opacity: 0,
          duration: 0.55,
          delay: 0.1,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        });

        gsap.from(".ab-phone", {
          x: 26,
          opacity: 0,
          duration: 0.55,
          delay: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        // Rows arrive one by one on scroll (first row stays visible at rest)
        gsap.utils.toArray<HTMLElement>(".ab-row").forEach((row, idx) => {
          gsap.from(row, {
            y: 18,
            opacity: idx === 0 ? 0.85 : 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 98%",
              end: "top 72%",
              scrub: true,
            },
          });
        });

        // Phone frame subtle scrub lift on scroll
        gsap.from(".ab-phone", {
          y: 20,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-phone",
            start: "top 95%",
            end: "top 55%",
            scrub: true,
          },
        });

        // Sparkles twinkle & waves move at different speeds on scroll
        gsap.to(".ab-sparkle", {
          scale: 1.25,
          rotate: 18,
          stagger: 0.2,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".ab-wave-top", {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".ab-wave-bot", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // Mission & Vision lines reveal on scroll (stay readable while peeking)
        gsap.from(".ab-mv-line", {
          y: 16,
          opacity: 0.75,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-mv-panel",
            start: "top 100%",
            end: "top 76%",
            scrub: true,
          },
        });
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
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="relative overflow-x-clip bg-[#FFFBF7] pb-20 pt-8 md:pb-24 md:pt-12"
    >
      {/* Background: cream with layered peach waves, deepening to orange at the bottom */}
      <svg
        viewBox="0 0 1536 1120"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="ab-wave-top">
          <path
            d="M-30 -20 L420 -20 C310 110, 170 175, -30 215 Z"
            fill="#FFF0E4"
          />
          <path
            d="M1140 -20 L1566 -20 L1566 250 C1380 205, 1230 110, 1140 -20 Z"
            fill="#FFE2C8"
            opacity="0.75"
          />
        </g>

        <g className="ab-wave-bot">
          <path
            d="M-30 840 C260 770, 560 910, 920 840 C1200 785, 1390 830, 1566 900 L1566 1140 L-30 1140 Z"
            fill="#FFE8D4"
          />
          <path
            d="M-30 960 C320 900, 680 1030, 1080 955 C1290 915, 1430 945, 1566 995 L1566 1140 L-30 1140 Z"
            fill="#FF6B2C"
            opacity="0.22"
          />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-8">
          {/* 1. Left heading (mobile: 1st) */}
          <header className="order-1 space-y-3 lg:col-span-6 lg:col-start-1 lg:row-start-1">

            <div className="relative inline-block">
              <svg
                viewBox="0 0 64 42"
                fill="none"
                aria-hidden="true"
                className="ab-hero-rise -mb-1 h-7 w-11"
              >
                <path d="M10 34 L22 14" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M26 34 L42 12" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M38 36 L56 26" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
              </svg>

              <h1 className="ab-hero-rise text-balance text-4xl font-extrabold leading-[1.04] tracking-tight text-[#1E1B18] sm:text-5xl xl:text-6xl">
                About Mikan
                <span className="mt-1 block text-[#D1480F]">Never Miss a Drop.</span>
              </h1>
            </div>
          </header>

          {/* 2. Right mascot + tilted HTML phone (mobile: 2nd) */}
          <div className="order-2 flex flex-col items-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <div className="relative flex w-full max-w-[560px] items-end justify-center overflow-hidden rounded-3xl bg-[#FFF2E6]/90 px-4 pt-8 pb-6 sm:px-8">
              {/* Soft peach blobs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#FFE2C8]/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#FFE7D3]/85"
              />

              {/* SVG sparkles */}
              <svg
                viewBox="0 0 520 420"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              >
                <path
                  className="ab-sparkle"
                  d="M72 72 L76 84 L88 88 L76 92 L72 104 L68 92 L56 88 L68 84 Z"
                  fill="#FF8F5E"
                />
                <path
                  className="ab-sparkle"
                  d="M462 64 L465 73 L474 76 L465 79 L462 88 L459 79 L450 76 L459 73 Z"
                  fill="#D9820B"
                />
              </svg>

              {/* Winking cat (top-right pose from mikan-poses.png) */}
              <div className="ab-mascot relative z-20 -mr-5 shrink-0 self-end sm:-mr-3">
                <Image
                  src="/pose-wink.png"
                  alt="Mikan the cat winking with a flask and magnifying glass beside a tilted phone showing demo classes"
                  width={371}
                  height={476}
                  priority
                  className="h-44 w-auto object-contain drop-shadow-[0_12px_20px_rgba(30,27,24,0.12)] sm:h-56"
                />
              </div>

              {/* Tilted phone frame showing demo3.jpeg */}
              <div className="ab-phone relative z-10 w-[180px] shrink-0 rotate-[3deg] overflow-hidden rounded-[28px] border-[5px] border-[#1E1B18] bg-[#1E1B18] shadow-[0_20px_40px_rgba(30,27,24,0.15)] sm:w-[205px]">
                <Image
                  src="/demo3.jpeg"
                  alt="Mikan Android app classes screen"
                  width={848}
                  height={1878}
                  priority
                  className="h-auto w-full rounded-[22px] object-cover"
                />
              </div>
            </div>

            <p className="mt-3 text-center text-xs font-medium text-[#59514B]">
              Interface illustration, demo data
            </p>
            <p className="mt-1 text-center text-xs font-semibold text-[#1E1B18]">
              Solo developer project
            </p>
          </div>

          {/* 3. Three wide rounded rows (mobile: 3rd) */}
          <section
            aria-label="Problem, mission, and vision"
            className="order-3 space-y-4 lg:col-span-6 lg:col-start-1 lg:row-start-2"
          >
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="ab-row flex items-start gap-4 rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-5 shadow-[0_10px_28px_rgba(30,27,24,0.05)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5DDD0] bg-[#FFF2E8] text-[#D1480F]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-[#1E1B18]">
                      {item.label}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#59514B]">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        </div>

        {/* 4. Bottom full-width rounded panel: Mission & Vision + What We Do */}
        <section
          aria-labelledby="mission-vision-heading"
          className="ab-mv-panel mt-10 rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-7 shadow-[0_14px_34px_rgba(30,27,24,0.06)] sm:p-10"
        >
          <h2
            id="mission-vision-heading"
            className="ab-mv-line text-2xl font-extrabold text-[#1E1B18] sm:text-3xl"
          >
            Mission &amp; Vision
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div className="ab-mv-line max-w-[70ch] space-y-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#D1480F]">
                Mission
              </h3>
              <p className="text-sm leading-relaxed text-[#59514B] sm:text-base">
                To eliminate missed deadlines and buried class updates by giving
                students and teachers a fast, clutter-free, mobile-first classroom
                that works reliably even on weak campus connections.
              </p>
            </div>

            <div className="ab-mv-line max-w-[70ch] space-y-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#D1480F]">
                Vision
              </h3>
              <p className="text-sm leading-relaxed text-[#59514B] sm:text-base">
                To replace clunky, desktop-era school portals and chaotic group
                chats with a lightweight pocket classroom that students actually
                enjoy opening every day.
              </p>
            </div>
          </div>

          <div className="ab-mv-line mt-8 border-t border-[#F3DFD0] pt-8">
            <h2 className="text-xl font-extrabold text-[#1E1B18] sm:text-2xl">
              What We Do
            </h2>
            <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-[#59514B] sm:text-base">
              Traditional university Learning Management Systems bury urgent updates behind slow desktop menus, while class
              Messenger group chats drown lecture slides under hundreds of
              replies. Mikan bridges that gap by combining the structure of an LMS
              with the speed and instant alerts of a modern consumer mobile app.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
