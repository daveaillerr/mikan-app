"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BellRing,
  Camera,
  CheckSquare,
  FileDown,
  KeyRound,
  Newspaper,
  Share2,
  WifiOff,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FeatureRow {
  slug: string;
  title: string;
  status: "Prototype" | "TBC";
  role: "Both" | "Teacher";
  description: string;
  folder: string;
  stack: string;
}

const FEATURE_ROWS: FeatureRow[] = [
  {
    slug: "google-auth-role",
    title: "Google sign-in & one-time role",
    status: "Prototype",
    role: "Both",
    description:
      "One-tap Google OAuth via Supabase with a permanent student or teacher role.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "classes-join-codes",
    title: "Classes & 6-character join codes",
    status: "Prototype",
    role: "Both",
    description:
      "Teachers generate unambiguous 6-character codes; students join in seconds.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "class-feed",
    title: "Class feed",
    status: "Prototype",
    role: "Both",
    description:
      "Newest-first stream separating announcements, materials, and exercises.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "urgent-alerts",
    title: "Urgent alerts",
    status: "Prototype",
    role: "Teacher",
    description:
      "Teacher toggle pins the latest urgent post as a top banner for up to 7 days.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "file-pass-through",
    title: "File pass-through",
    status: "Prototype",
    role: "Both",
    description:
      "Files up to 10 MB, cached once and opened in the phone's own viewer.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "exercises-submissions",
    title: "Exercises & photo submission",
    status: "Prototype",
    role: "Both",
    description:
      "Teachers set due dates; students submit a photo or document.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "manual-grading",
    title: "Manual grading",
    status: "Prototype",
    role: "Teacher",
    description:
      "See who submitted, then return a grade and short feedback.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "share-to-messenger",
    title: "Share to Messenger",
    status: "Prototype",
    role: "Both",
    description:
      "Send a preformatted announcement through the phone's share sheet.",
    folder: "TBC",
    stack: "TBC",
  },
  {
    slug: "push-offline-resilience",
    title: "Push notifications & offline",
    status: "TBC",
    role: "Both",
    description:
      "Alerts for new and urgent posts, and a readable feed when offline.",
    folder: "TBC",
    stack: "TBC",
  },
];

function FeatureIcon({ slug }: { slug: string }) {
  if (slug === "google-auth-role") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
    );
  }

  const icons: Record<string, typeof KeyRound> = {
    "classes-join-codes": KeyRound,
    "class-feed": Newspaper,
    "urgent-alerts": BellRing,
    "file-pass-through": FileDown,
    "exercises-submissions": Camera,
    "manual-grading": CheckSquare,
    "share-to-messenger": Share2,
    "push-offline-resilience": WifiOff,
  };

  const Icon = icons[slug] ?? Newspaper;
  return <Icon className="h-6 w-6 text-[#D1480F]" aria-hidden="true" />;
}

export function FeaturesList() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Heading & peeking cat settle cleanly on load so first rows are immediately visible
        gsap.from(".ft-heading", {
          y: 22,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".ft-mascot", {
          y: 28,
          opacity: 0,
          duration: 0.55,
          delay: 0.08,
          ease: "back.out(1.3)",
          clearProps: "transform,opacity",
        });

        // Subtle wave parallax on scroll
        gsap.to(".ft-wave-back", {
          y: 36,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.to(".ft-wave-front", {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // Rows 3+ slide in one by one as each enters; first two rows stay visible on load
        gsap.utils.toArray<HTMLElement>(".ft-row").forEach((row, idx) => {
          const icon = row.querySelector(".ft-row-icon");
          if (idx < 2) return;

          gsap.from(row, {
            y: 28,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 95%",
              end: "top 72%",
              scrub: true,
            },
          });

          if (icon) {
            gsap.from(icon, {
              scale: 0.72,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 92%",
                end: "top 72%",
                scrub: true,
              },
            });
          }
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
      className="relative overflow-x-clip bg-[#FFFBF7] pb-20 pt-8 md:pb-28 md:pt-12"
    >
      {/* Background layered peach & orange waves, sparkles, and curved dashed line */}
      <svg
        viewBox="0 0 1440 1200"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="ft-wave-back">
          <path
            d="M-40 160 C260 60, 560 220, 920 120 C1180 45, 1340 90, 1480 150 L1480 -40 L-40 -40 Z"
            fill="#FFF0E4"
          />
          <path
            d="M1060 -20 C1200 40, 1350 90, 1480 70 L1480 340 C1310 300, 1170 210, 1060 -20 Z"
            fill="#FFE2C8"
            opacity="0.7"
          />
        </g>

        <g className="ft-wave-front">
          <path
            d="M-40 960 C240 880, 520 1020, 860 950 C1140 890, 1320 940, 1480 1010 L1480 1240 L-40 1240 Z"
            fill="#FFF2E6"
          />
          <path
            d="M-40 1070 C280 1010, 620 1130, 1020 1060 C1230 1025, 1360 1045, 1480 1090 L1480 1240 L-40 1240 Z"
            fill="#FF6B2C"
            opacity="0.09"
          />
        </g>

        {/* Curved dashed line */}
        <path
          d="M60 240 C340 150, 740 190, 1060 130"
          stroke="#ECC2A2"
          strokeWidth="2.5"
          strokeDasharray="8 8"
          strokeLinecap="round"
        />

        {/* Small sparkles */}
        <path
          d="M210 120 L213 130 L223 133 L213 136 L210 146 L207 136 L197 133 L207 130 Z"
          fill="#FF8F5E"
        />
        <path
          d="M1320 420 L1323 428 L1331 431 L1323 434 L1320 442 L1317 434 L1309 431 L1317 428 Z"
          fill="#D9820B"
        />
        <circle cx="120" cy="680" r="9" fill="#FFE0C8" />
        <circle cx="1350" cy="790" r="11" fill="#FFD9BE" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1120px] px-6 md:px-10">
        {/* Heading & top-right peeking cat */}
        <div className="relative flex flex-col items-start justify-between gap-4 pb-6 md:flex-row md:items-end md:pb-8">
          <h1 className="ft-heading text-5xl font-extrabold tracking-tight text-[#1E1B18] sm:text-6xl md:text-7xl">
            Features
          </h1>

          {/* Mascot peeking behind first row (shrunk above list on phones) */}
          <div className="ft-mascot relative self-end md:-mb-14 md:mr-6">
            {/* Three orange burst strokes */}
            <svg
              viewBox="0 0 64 56"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -top-3 h-11 w-12"
            >
              <path d="M40 42 L16 32" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round" />
              <path d="M44 30 L24 14" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round" />
              <path d="M52 24 L46 6" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round" />
            </svg>

            <Image
              src="/pose-c.png"
              alt="Mikan the cat looking through a magnifying glass"
              width={405}
              height={453}
              priority
              className="h-28 w-auto object-contain sm:h-32 md:h-40"
            />
          </div>
        </div>

        {/* Single column of 9 wide, rounded feature rows */}
        <div className="relative z-10 space-y-4">
          {FEATURE_ROWS.map((row) => (
            <div
              key={row.slug}
              className="ft-row flex items-center gap-4 rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] px-5 py-5 shadow-[0_10px_28px_rgba(30,27,24,0.05)] transition-transform duration-150 hover:-translate-y-0.5 sm:gap-6 sm:px-7 sm:py-6"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center sm:gap-5">
                {/* Left icon tile */}
                <div className="ft-row-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F5DDD0] bg-[#FFF8F2] sm:h-14 sm:w-14">
                  <FeatureIcon slug={row.slug} />
                </div>

                {/* Title, badges, description, monospace folder & stack */}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-extrabold text-[#1E1B18] sm:text-xl">
                      {row.title}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-[#1E1B18] ${
                        row.status === "TBC"
                          ? "border border-[#E6E0DA] bg-[#F5EFEA]"
                          : "bg-[#FFF0E6]"
                      }`}
                    >
                      {row.status}
                    </span>
                    <span className="rounded-full border border-[#E6E0DA] bg-[#FFFBF7] px-2.5 py-0.5 text-xs font-semibold text-[#1E1B18]">
                      {row.role}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#59514B] sm:text-base">
                    {row.description}
                  </p>

                  <p className="break-words font-mono text-xs text-[#59514B]">
                    Folder: {row.folder} · Stack: {row.stack}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
