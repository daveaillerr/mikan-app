"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/mikan";
import styles from "./ClosingCtaSection.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADLINE_WORDS = [
  { text: "Try", orange: false },
  { text: "it", orange: false },
  { text: "or", orange: false },
  { text: "contribute.", orange: true },
];

export function ClosingCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "bottom bottom",
            scrub: true,
          },
        });

        tl.from(".cc-top-waves", { y: -20, opacity: 0.25, duration: 0.35, ease: "none" }, 0);

        gsap.utils.toArray<SVGPathElement>(".cc-dash").forEach((path, i) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: "8 8", strokeDashoffset: len });
          tl.to(path, { strokeDashoffset: 0, duration: 0.4, ease: "none" }, i * 0.06);
        });

        tl.from(
          ".cc-mascot",
          { y: 40, scale: 0.9, opacity: 0.15, duration: 0.4, ease: "none" },
          0.08
        );

        tl.from(
          ".cc-tile-left",
          { x: -48, y: 16, opacity: 0, duration: 0.38, ease: "none" },
          0.14
        ).from(
          ".cc-tile-right",
          { x: 48, y: 16, opacity: 0, duration: 0.38, ease: "none" },
          0.16
        );

        tl.from(
          ".cc-word",
          { y: 20, opacity: 0, stagger: 0.07, duration: 0.28, ease: "none" },
          0.24
        );

        tl.from(".cc-sub", { y: 14, opacity: 0, duration: 0.22, ease: "none" }, 0.42).from(
          ".cc-btn",
          { y: 18, opacity: 0, stagger: 0.08, duration: 0.26, ease: "none" },
          0.52
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-offscreen={offscreen ? "true" : "false"}
      className={`${styles.ctaSection} relative z-10 overflow-hidden bg-[#FFFBF7] pt-12 pb-16 md:pt-[64px] md:pb-[96px]`}
    >
      {/* Smooth top transition fade into the CTA section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-24 bg-gradient-to-b from-[#FFFBF7] via-[#FFFBF7]/75 to-transparent"
      />
      {/* Background: top-corner layered peach shapes, lower side waves & curvy dashed lines */}
      <svg
        viewBox="0 0 1672 780"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="cc-top-waves pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Top-left layered peach shape */}
        <path d="M-20 -10 L360 -10 C280 85, 150 140, -20 175 Z" fill="#FFF2E6" />
        <path d="M-20 -10 L230 -10 C175 55, 95 95, -20 115 Z" fill="#FFE7D3" opacity="0.8" />

        {/* Top-right layered peach shape */}
        <path d="M1310 -10 L1692 -10 L1692 180 C1520 145, 1390 85, 1310 -10 Z" fill="#FFF2E6" />
        <path d="M1440 -10 L1692 -10 L1692 115 C1575 95, 1495 55, 1440 -10 Z" fill="#FFE7D3" opacity="0.8" />

        {/* Gentle lower side waves above footer */}
        <path d="M-20 620 C160 595, 310 660, 440 785 L-20 785 Z" fill="#FFF3E8" />
        <path d="M1692 620 C1510 595, 1360 660, 1230 785 L1692 785 Z" fill="#FFF3E8" />

        {/* Small decorative circles */}
        <circle cx="290" cy="240" r="10" fill="#FFE0C8" />
        <circle cx="1390" cy="250" r="12" fill="#FFD9BE" />
        <circle cx="220" cy="540" r="8" fill="#FFE6D3" />
        <circle cx="1450" cy="530" r="9" fill="#FFE6D3" />

        {/* Curvy dashed lines from upper corners toward the two tiles */}
        <path
          className="cc-dash"
          d="M110 110 C220 220, 390 150, 560 225"
          stroke="#ECC2A2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          className="cc-dash"
          d="M1562 110 C1450 220, 1280 150, 1110 225"
          stroke="#ECC2A2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Centered CTA content */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 text-center md:px-10">
        {/* Mascot stage */}
        <div className="relative flex items-center justify-center">
          {/* Left tilted white tile: GitHub mark */}
          <div className="cc-tile-left relative z-20 -mr-2 hidden sm:block md:mr-5">
            <div
              aria-hidden="true"
              className={`${styles.floatTileLeft} flex h-16 w-16 items-center justify-center rounded-3xl border border-[#F3DFD0] bg-[#FFFFFF] text-[#1E1B18] shadow-[0_14px_30px_rgba(30,27,24,0.08)] sm:h-20 sm:w-20 lg:h-[96px] lg:w-[96px]`}
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current lg:h-10 lg:w-10">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
          </div>

          {/* Mascot on wide soft irregular peach blob, flat peach shadow, sparkles LEFT, tapered bursts UPPER RIGHT */}
          <div className="cc-mascot relative flex flex-col items-center px-6 sm:px-10">
            {/* Wide, soft, irregular peach blob */}
            <svg
              viewBox="0 0 340 260"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -bottom-2 top-3 h-full w-[calc(100%+48px)]"
            >
              <path
                d="M52 78 C98 18, 224 14, 286 72 C346 128, 336 218, 260 242 C184 266, 72 252, 32 198 C-4 148, 14 126, 52 78 Z"
                fill="#FFE8D6"
              />
            </svg>

            {/* Sparkles on LEFT, three short thick tapered burst strokes on UPPER RIGHT */}
            <svg
              viewBox="0 0 340 280"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -top-6 z-20 h-[calc(100%+24px)] w-[calc(100%+64px)]"
            >
              {/* Two sparkles on the LEFT of the cat */}
              <path
                className={styles.sparkle}
                d="M36 74 L40 86 L52 90 L40 94 L36 106 L32 94 L20 90 L32 86 Z"
                fill="#FF8F5E"
              />
              <path
                className={styles.sparkle}
                d="M56 142 L59 150 L67 153 L59 156 L56 164 L53 156 L45 153 L53 150 Z"
                fill="#D9820B"
              />

              {/* Three short thick tapered burst strokes at cat's UPPER RIGHT */}
              <path d="M266 54 L286 24 C290 22, 294 26, 291 31 L270 57 Z" fill="#FF6B2C" />
              <path d="M278 68 L308 50 C312 49, 314 55, 310 58 L280 73 Z" fill="#FF6B2C" />
              <path d="M282 86 L312 82 C316 83, 316 89, 311 90 L282 91 Z" fill="#FF6B2C" />
            </svg>

            <Image
              src="/pose-b.png"
              alt="Mikan the cat holding a flask and magnifying glass"
              width={349}
              height={458}
              loading="lazy"
              className="relative z-10 h-40 w-auto object-contain sm:h-48 lg:h-[220px]"
            />2
          </div>

          {/* Right tilted white tile: envelope */}
          <div className="cc-tile-right relative z-20 -ml-2 hidden sm:block md:ml-5">
            <div
              aria-hidden="true"
              className={`${styles.floatTileRight} flex h-16 w-16 items-center justify-center rounded-3xl border border-[#F3DFD0] bg-[#FFFFFF] text-[#1E1B18] shadow-[0_14px_30px_rgba(30,27,24,0.08)] sm:h-20 sm:w-20 lg:h-[96px] lg:w-[96px]`}
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current lg:h-10 lg:w-10">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Heavy headline */}
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#1E1B18] sm:text-5xl lg:mt-6 lg:text-[64px] lg:leading-[1.04]">
          {HEADLINE_WORDS.map((w, i) => (
            <span
              key={`${w.text}-${i}`}
              className={`cc-word mr-[0.24em] inline-block last:mr-0 ${
                w.orange ? "text-[#FF6B2C]" : "text-[#1E1B18]"
              }`}
            >
              {w.text}
            </span>
          ))}
        </h2>

        {/* Subtitle */}
        <p className="cc-sub mt-2.5 text-base text-[#6E655F] sm:text-lg lg:mt-3 lg:text-[22px] lg:leading-snug">
          Built by {SITE.developer} under the {SITE.license} license.
        </p>

        {/* Two matching pill buttons (24px gap) */}
        <div className="mt-6 flex w-full max-w-2xl flex-col items-center justify-center gap-6 sm:flex-row lg:mt-7 lg:max-w-none">
          <div className="cc-btn w-full sm:w-auto">
            <a
              href="https://github.com/daveaillerr/mikan-app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#FF6B2C] px-7 text-sm font-bold text-[#1E1B18] shadow-[0_4px_0_#D1480F,0_10px_20px_rgba(30,27,24,0.08)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] sm:w-auto sm:px-8 sm:text-base lg:h-[52px] lg:px-8 lg:text-[16px]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current lg:h-[18px] lg:w-[18px]">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>

          <div className="cc-btn w-full sm:w-auto">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#FFF0E6] px-7 text-sm font-bold text-[#1E1B18] shadow-[0_4px_0_#F2B999,0_10px_20px_rgba(30,27,24,0.06)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] sm:w-auto sm:px-8 sm:text-base lg:h-[52px] lg:px-8 lg:text-[16px]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current lg:h-[18px] lg:w-[18px]">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
