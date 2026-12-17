"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ExternalLink, Mail } from "lucide-react";
import { SITE } from "@/data/mikan";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEACHER_BULLETS = [
  "Create classes and share or regenerate 6-character join codes",
  "View the roster of enrolled students",
  "Post announcements, materials (.ppt, .pptx, .pdf, .doc, .docx or a link) and exercises",
  "Mark posts urgent (the banner expires after 7 days)",
  "Review submitted and missing work, then give a grade and short feedback",
];

const STUDENT_BULLETS = [
  "Join multiple classes with 6-character codes",
  "Read a newest-first feed with the urgent banner pinned on top",
  "Download materials once and open them in the phone's own viewer",
  "Submit one photo (compressed under 350 KB) or one document (under 10 MB) per exercise",
  "Track 5 states: Not Submitted, Due Soon, Overdue, Submitted, Graded",
];

export function PeopleContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Above-the-fold entrance: readable immediately on load
        gsap.from(".pp-burst", {
          scale: 0.4,
          opacity: 0,
          stagger: 0.06,
          duration: 0.35,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
        });

        gsap.from(".pp-heading", {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".pp-card-teacher", {
          x: -28,
          opacity: 0,
          duration: 0.5,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".pp-card-student", {
          x: 28,
          opacity: 0,
          duration: 0.5,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".pp-icon-bounce", {
          scale: 0.78,
          duration: 0.5,
          delay: 0.16,
          ease: "back.out(1.6)",
          clearProps: "transform",
        });

        gsap.from(".pp-bullet-top", {
          y: 10,
          opacity: 0,
          stagger: 0.04,
          duration: 0.35,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        // Waves drift at different speeds on scroll
        gsap.to(".pp-wave-top", {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".pp-wave-bot", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // Solo Developer card scrubs in as scrolled into view (stays readable while peeking)
        gsap.from(".pp-card-dev", {
          y: 22,
          opacity: 0.75,
          ease: "none",
          scrollTrigger: {
            trigger: ".pp-card-dev",
            start: "top 100%",
            end: "top 80%",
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
      className="relative overflow-x-clip bg-[#FFFBF7] pb-20 pt-10 md:pb-24 md:pt-14"
    >
      {/* Background: soft peach & orange corner waves + one sparkle on the right */}
      <svg
        viewBox="0 0 1440 960"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pp-wave-top">
          <path
            d="M-30 -20 L380 -20 C290 95, 160 155, -30 190 Z"
            fill="#FFF0E4"
          />
          <path
            d="M1120 -20 L1470 -20 L1470 220 C1310 175, 1200 90, 1120 -20 Z"
            fill="#FFE2C8"
            opacity="0.75"
          />
        </g>

        <g className="pp-wave-bot">
          <path
            d="M-30 780 C160 740, 320 820, 480 980 L-30 980 Z"
            fill="#FFF2E6"
          />
          <path
            d="M1470 760 C1280 730, 1140 820, 1000 980 L1470 980 Z"
            fill="#FF6B2C"
            opacity="0.1"
          />
        </g>

        {/* One sparkle on the right */}
        <path
          d="M1330 290 L1334 303 L1347 307 L1334 311 L1330 324 L1326 311 L1313 307 L1326 303 Z"
          fill="#FF8F5E"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10">
        {/* Three orange burst strokes + heading + intro */}
        <header className="max-w-3xl">
          <svg
            viewBox="0 0 64 42"
            fill="none"
            aria-hidden="true"
            className="mb-2 h-8 w-12"
          >
            <path
              className="pp-burst"
              d="M10 34 L22 14"
              stroke="#FF6B2C"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              className="pp-burst"
              d="M26 34 L42 12"
              stroke="#FF6B2C"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              className="pp-burst"
              d="M38 36 L56 26"
              stroke="#FF6B2C"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>

          <h1 className="pp-heading text-4xl font-extrabold tracking-tight text-[#1E1B18] sm:text-5xl md:text-6xl">
            People &amp; Roles
          </h1>
          <p className="pp-heading mt-4 text-base leading-relaxed text-[#59514B] sm:text-lg">
            Mikan keeps Teacher and Student apabilities clearly
            separated. Roles are chosen once at onboarding and fixed in v1.
          </p>
        </header>

        {/* Two equal rounded cards side by side */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Teacher Card */}
          <section className="pp-card-teacher flex flex-col rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-7 shadow-[0_14px_34px_rgba(30,27,24,0.05)] sm:p-8">
            <div className="flex items-start gap-4">
              {/* Graduation cap SVG icon tile */}
              <div className="pp-icon-bounce flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F5DDD0] bg-[#FFF2E8]">
                <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
                  <path
                    d="M16 5 L3 11.5 L16 18 L29 11.5 Z"
                    fill="#FF6B2C"
                    stroke="#1E1B18"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 14.5 V21 C8 23.5, 11.5 25.5, 16 25.5 C20.5 25.5, 24 23.5, 24 21 V14.5"
                    stroke="#1E1B18"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="#FFF8F2"
                  />
                  <path
                    d="M27 12.5 V21"
                    stroke="#1E1B18"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="27" cy="22.5" r="1.8" fill="#D1480F" />
                </svg>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#1E1B18]">Teacher</h2>
                <p className="mt-1 text-sm text-[#59514B]">
                  Runs the class without fighting a desktop portal.
                </p>
              </div>
            </div>

            <div className="my-6 border-t border-[#F3DFD0]" />

            <ul className="space-y-3 text-sm leading-relaxed text-[#1E1B18] sm:text-base">
              {TEACHER_BULLETS.map((item) => (
                <li key={item} className="pp-bullet-top flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FF6B2C]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Student Card */}
          <section className="pp-card-student flex flex-col rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-7 shadow-[0_14px_34px_rgba(30,27,24,0.05)] sm:p-8">
            <div className="flex items-start gap-4">
              {/* Simple student avatar SVG icon tile */}
              <div className="pp-icon-bounce flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F5DDD0] bg-[#FFF2E8]">
                <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
                  <circle
                    cx="16"
                    cy="11.5"
                    r="5"
                    fill="#FF8F5E"
                    stroke="#1E1B18"
                    strokeWidth="2"
                  />
                  <path
                    d="M6.5 26 C7.5 20.5, 11.5 18, 16 18 C20.5 18, 24.5 20.5, 25.5 26"
                    fill="#FFF8F2"
                    stroke="#1E1B18"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#1E1B18]">Student</h2>
                <p className="mt-1 text-sm text-[#59514B]">
                  Checks updates and submits work in under a minute.
                </p>
              </div>
            </div>

            <div className="my-6 border-t border-[#F3DFD0]" />

            <ul className="space-y-3 text-sm leading-relaxed text-[#1E1B18] sm:text-base">
              {STUDENT_BULLETS.map((item) => (
                <li key={item} className="pp-bullet-top flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FF6B2C]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
