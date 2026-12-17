"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, Check, Copy, FileText } from "lucide-react";
import { SITE } from "@/data/mikan";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SHORT_35 =
  "Mikan is a mobile-first, zero-clutter pocket classroom for university and school students and teachers. Built on free-tier infrastructure as an Android prototype, it replaces buried LMS updates and chaotic group chats. Never Miss a Drop.";

const LONG_100 =
  "Mikan is a mobile-first, zero-clutter pocket classroom app built for university and school students and their teachers. Designed as a 2–4 week solo-developer MVP on $0 free-tier infrastructure, Mikan aims to eliminate missed deadlines and buried updates caused by desktop-era LMS portals and noisy class group chats. Teachers create classes with 6-character join codes, pin urgent alerts, share lecture files, and grade submissions. Students join via Google OAuth, read a clean newest-first feed, and submit on-device compressed photos in seconds. Currently an Android prototype (MIT licensed), Mikan is built with React Native, Expo, TypeScript, and Supabase. Never Miss a Drop.";

const COLORS = [
  { name: "Tangerine", hex: "#FF6B2C" },
  { name: "Lip", hex: "#D1480F" },
  { name: "Citrus Glow", hex: "#FFF0E6" },
  { name: "Warm Cream", hex: "#FFFBF7" },
  { name: "Milk", hex: "#FFFFFF" },
  { name: "Warm Stone", hex: "#E6E0DA" },
  { name: "Espresso Ink", hex: "#1E1B18" },
  { name: "Warm Slate", hex: "#6E655F" },
  { name: "Matcha", hex: "#2E9E6B" },
  { name: "Marigold", hex: "#D9820B" },
  { name: "Crimson", hex: "#D9383A" },
];

export function PressKitContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const handleCopy = (id: string, text: string, label: string) => {
    setCopiedId(id);
    setAnnouncement(`Copied ${label}`);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === id ? null : cur));
    }, 1800);
    navigator.clipboard?.writeText(text).catch(() => {});
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On load: heading rises, hand-drawn underline draws, cat springs up
        gsap.from(".pk-hero-rise", {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        const underline = rootRef.current?.querySelector<SVGPathElement>(".pk-underline");
        if (underline) {
          const len = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(underline, {
            strokeDashoffset: 0,
            duration: 0.55,
            delay: 0.2,
            ease: "power2.out",
          });
        }

        gsap.from(".pk-mascot", {
          y: 26,
          scale: 0.92,
          opacity: 0,
          duration: 0.55,
          delay: 0.1,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        });

        // On scroll: panels slide in
        gsap.utils.toArray<HTMLElement>(".pk-panel").forEach((panel) => {
          gsap.from(panel, {
            y: 24,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 95%",
              end: "top 72%",
              scrub: true,
            },
          });
        });

        // Swatches pop one by one
        gsap.from(".pk-swatch", {
          y: 18,
          scale: 0.92,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".pk-swatches-grid",
            start: "top 92%",
            end: "top 58%",
            scrub: true,
          },
        });

        // Sparkles twinkle & waves move at different speeds
        gsap.to(".pk-sparkle", {
          scale: 1.25,
          rotate: 18,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".pk-wave-top", {
          y: 28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".pk-wave-bot", {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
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
      {/* Screen reader live announcement for Copy actions */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Background: cream with soft peach blobs & orange waves at the bottom */}
      <svg
        viewBox="0 0 1536 1400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pk-wave-top">
          <path
            d="M-30 -20 L420 -20 C310 110, 170 175, -30 215 Z"
            fill="#FFF0E4"
          />
          <circle cx="1320" cy="180" r="170" fill="#FFE6D3" opacity="0.65" />
        </g>

        <g className="pk-wave-bot">
          <path
            d="M-30 1160 C260 1100, 560 1230, 920 1160 C1200 1105, 1390 1150, 1566 1220 L1566 1420 L-30 1420 Z"
            fill="#FFE8D4"
          />
          <path
            d="M-30 1270 C320 1210, 680 1330, 1080 1255 C1290 1215, 1430 1245, 1566 1295 L1566 1420 L-30 1420 Z"
            fill="#FF6B2C"
            opacity="0.18"
          />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-14 px-6 md:px-10">
        {/* TOP */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">

            <div className="relative inline-block">
              <svg
                viewBox="0 0 64 42"
                fill="none"
                aria-hidden="true"
                className="pk-hero-rise -mb-1 h-7 w-11"
              >
                <path d="M10 34 L22 14" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M26 34 L42 12" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M38 36 L56 26" stroke="#FF6B2C" strokeWidth="4.5" strokeLinecap="round" />
              </svg>

              <h1 className="pk-hero-rise text-5xl font-extrabold tracking-tight text-[#1E1B18] sm:text-6xl xl:text-7xl">
                Press{" "}
                <span className="relative inline-block text-[#D1480F]">
                  Kit
                  <svg
                    viewBox="0 0 120 14"
                    fill="none"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 w-full"
                  >
                    <path
                      className="pk-underline"
                      d="M4 9 C36 3, 82 3, 116 8"
                      stroke="#FF6B2C"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="pk-hero-rise pt-2 text-base leading-relaxed text-[#59514B] sm:text-lg">
              Verbatim copy, brand tokens, and usage rules. Contact:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-[#1E1B18] underline decoration-[#FF6B2C] underline-offset-4 hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
              >
                {SITE.email}
              </a>
            </p>
          </div>

          {/* Right: square peach box with cat + MIKAN document card centered as one group */}
          <div className="pk-mascot relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl bg-[#FFF2E6]/90 p-6 sm:p-[40px] lg:w-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#FFE2C8]/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#FFE7D3]/85"
              />

              {/* Centered group (cat + document card + sparkles inside padded bounds) */}
              <div className="relative z-10 flex w-full items-center justify-center">
                {/* Sparkles */}
                <svg
                  viewBox="0 0 340 280"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                >
                  <path
                    className="pk-sparkle"
                    d="M22 24 L25 33 L34 36 L25 39 L22 48 L19 39 L10 36 L19 33 Z"
                    fill="#FF8F5E"
                  />
                  <path
                    className="pk-sparkle"
                    d="M312 18 L315 27 L324 30 L315 33 L312 42 L309 33 L300 30 L309 27 Z"
                    fill="#D9820B"
                  />
                </svg>

                {/* Top-middle pose from mikan-poses.png, scaled up without stretching */}
                <Image
                  src="/pose-a.png"
                  alt="Mikan the cat beside a press kit document showing the Mikan app icon"
                  width={381}
                  height={458}
                  priority
                  className="relative z-20 -mr-3 h-52 w-auto shrink-0 object-contain drop-shadow-[0_12px_20px_rgba(30,27,24,0.12)] sm:h-64"
                />

                {/* Document card slightly overlapping cat's right edge, clear of face & magnifier */}
                <div className="relative z-10 mt-8 w-32 shrink-0 rotate-[4deg] rounded-2xl border border-[#F3DFD0] bg-[#FFFFFF] p-3.5 shadow-[0_16px_32px_rgba(30,27,24,0.1)] sm:w-36 sm:p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/android-icon-foreground.png"
                      alt=""
                      width={36}
                      height={36}
                      className="h-8 w-8 rounded-xl bg-[#FF6B2C] object-contain sm:h-9 sm:w-9"
                    />
                    <span className="text-xs font-extrabold text-[#1E1B18]">MIKAN</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2 w-full rounded-full bg-[#F3DFD0]" />
                    <div className="h-2 w-4/5 rounded-full bg-[#E6E0DA]" />
                    <div className="h-2 w-3/5 rounded-full bg-[#E6E0DA]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VERBATIM COPY */}
        <section className="space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#1E1B18] sm:text-3xl">
              Verbatim Copy
            </h2>
            <div className="h-1.5 w-14 rounded-full bg-[#FF6B2C]" />
          </div>

          <div className="space-y-5">
            {/* 35-word panel */}
            <div className="pk-panel rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_rgba(30,27,24,0.05)] sm:p-8">
              <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 flex-1 space-y-3">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#59514B]">
                    35-Word Description
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1E1B18] sm:text-base text-justify">
                    {SHORT_35}
                  </p>
                </div>

                {/* Bottom-left pose from mikan-poses.png (sitting with flask and heart) */}
                <div className="flex w-full shrink-0 items-center justify-center md:w-36">
                  <Image
                    src="/pose-sitting.png"
                    alt="Mikan sitting with a flask and a heart"
                    width={374}
                    height={406}
                    className="h-[90px] w-auto object-contain md:h-[120px]"
                  />
                </div>
              </div>

              <div className="my-5 border-t border-[#F3DFD0]" />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy("short35", SHORT_35, "35-word description")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F0D9C8] bg-[#FFF0E6] px-5 py-2 text-xs font-bold text-[#1E1B18] transition-colors hover:border-[#1E1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
                >
                  {copiedId === "short35" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E9E6B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D1480F]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 100-word panel */}
            <div className="pk-panel rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_rgba(30,27,24,0.05)] sm:p-8">
              <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 flex-1 space-y-3">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#59514B]">
                    100-Word Description
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1E1B18] sm:text-base text-justify">
                    {LONG_100}
                  </p>
                </div>

                {/* Bottom-right pose from mikan-poses.png */}
                <div className="flex w-full shrink-0 items-center justify-center md:w-36">
                  <Image
                    src="/pose-c.png"
                    alt="Mikan with a magnifying glass and question mark"
                    width={405}
                    height={453}
                    className="h-[90px] w-auto object-contain md:h-[120px]"
                  />
                </div>
              </div>

              <div className="my-5 border-t border-[#F3DFD0]" />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy("long100", LONG_100, "100-word description")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F0D9C8] bg-[#FFF0E6] px-5 py-2 text-xs font-bold text-[#1E1B18] transition-colors hover:border-[#1E1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
                >
                  {copiedId === "long100" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E9E6B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D1480F]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* BRAND COLORS (11 swatches, 5 per row on desktop, 2 per row on phones) */}
        <section className="space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#1E1B18] sm:text-3xl">
              Brand Colors
            </h2>
            <div className="h-1.5 w-14 rounded-full bg-[#FF6B2C]" />
          </div>

          <div className="pk-swatches-grid grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => {
              const isCopied = copiedId === c.hex;
              return (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => handleCopy(c.hex, c.hex, `${c.name} ${c.hex}`)}
                  className="pk-swatch flex flex-col rounded-2xl border border-[#F5DDD0] bg-[#FFFFFF] p-3.5 text-left shadow-xs transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
                >
                  <div
                    className="h-14 w-full rounded-xl border border-[#E6E0DA]"
                    style={{ backgroundColor: c.hex }}
                  />
                  <p className="mt-2.5 text-xs font-extrabold text-[#1E1B18]">
                    {c.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#59514B]">
                    {isCopied ? "Copied" : c.hex}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* EXISTING BOTTOM PART (Typography + Assets & Usage Rules + Back-to-top) */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="pk-panel rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_rgba(30,27,24,0.05)] sm:p-7">
            <h2 className="text-xl font-extrabold text-[#1E1B18]">Typography</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#1E1B18]">
              <li>Headings: Plus Jakarta Sans</li>
              <li>Body: Inter</li>
              <li>Join codes &amp; badges: JetBrains Mono</li>
            </ul>
          </div>

          <div className="pk-panel rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_rgba(30,27,24,0.05)] sm:p-7">
            <h2 className="text-xl font-extrabold text-[#1E1B18]">
              Assets &amp; Usage Rules
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-[#1E1B18]">
              <li>
                App icon:{" "}
                <a
                  href="/android-icon-foreground.png"
                  download
                  className="font-semibold underline decoration-[#FF6B2C] underline-offset-4 hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1B18]"
                >
                  android-icon-foreground.png
                </a>
              </li>
              <li>
                Mascot poses:{" "}
                <a
                  href="/mikan_ref1.png"
                  download
                  className="font-semibold underline decoration-[#FF6B2C] underline-offset-4 hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1B18]"
                >
                  mikan_ref1.png
                </a>
                ,{" "}
                <a
                  href="/mikanref_2.png"
                  download
                  className="font-semibold underline decoration-[#FF6B2C] underline-offset-4 hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1B18]"
                >
                  mikanref_2.png
                </a>{" "}.
              </li>
              <li>Use Espresso Ink (#1E1B18) on Tangerine (#FF6B2C) for WCAG AA.</li>
              <li>Do not use Matcha or Marigold for small text on white.</li>
              <li>Only tagline: &ldquo;{SITE.tagline}&rdquo;</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
