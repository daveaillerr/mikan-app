"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CARDS = [
  {
    href: "/people",
    img: "/pose-b.png",
    alt: "Mikan mascot for students",
    title: "For Students",
    body: "Get updates, turn in work, and stay on track.",
    isIcon: false,
  },
  {
    href: "/people",
    img: "/pose-c.png",
    alt: "Mikan mascot for teachers",
    title: "For Teachers",
    body: "Share, grade, and manage your class.",
    isIcon: false,
  },
  {
    href: "/about",
    img: "/android-icon-foreground.png",
    alt: "Mikan app icon",
    title: "Built by Dave Aillerr Rivas",
    body: "A solo project, crafted with passion.",
    isIcon: true,
  },
];

export function ClassroomSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrubTrigger = {
          trigger: sectionRef.current,
          start: "top 92%",
          end: "top 50%",
          scrub: true,
        };

        gsap.from(".cs-pill", {
          y: 18,
          opacity: 0,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.from(".cs-headline", {
          y: 26,
          opacity: 0,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.from(".cs-underline", {
          scaleX: 0,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.from(".cs-copy", {
          y: 20,
          opacity: 0,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.from(".cs-mascot", {
          y: 42,
          opacity: 0,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.from(".cs-card", {
          y: 44,
          opacity: 0,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.utils.toArray<SVGPathElement>(".cs-dash-line").forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: "8 8", strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: scrubTrigger,
          });
        });

        gsap.to(".cs-blob-tr", {
          x: -18,
          y: 24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".cs-waves-bl", {
          x: 16,
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".cs-content", {
          y: -28,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "bottom 75%",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[#FFFBF7] py-10 md:py-14"
    >

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-linear-to-b from-[#FFFBF7] to-[#FFFBF7]/0" />

      {/* Background SVG shapes & curved dashed lines, feathered at both edges */}
      <svg
        viewBox="0 0 1672 941"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_7rem,black_calc(100%_-_7rem),transparent)]"
      >
        {/* Top-right peach blob + small oval */}
        <g className="cs-blob-tr">
          <path
            d="M1260 -40 C1400 -40, 1600 -20, 1710 60 L1710 350 C1560 390, 1360 340, 1270 220 C1190 110, 1180 -10, 1260 -40 Z"
            fill="#FFEFE2"
          />
          <ellipse
            cx="1195"
            cy="118"
            rx="28"
            ry="18"
            transform="rotate(-18 1195 118)"
            fill="#FFE4CE"
          />
        </g>

        {/* Bottom-left layered peach waves */}
        <g className="cs-waves-bl">
          <path
            d="M-40 690 C190 640, 410 730, 620 820 C760 880, 880 930, 980 960 L-40 960 Z"
            fill="#FFF2E7"
          />
          <path
            d="M-40 780 C160 740, 340 820, 520 890 C630 935, 720 955, 810 960 L-40 960 Z"
            fill="#FFE7D4"
          />
        </g>

        {/* Two curved dashed lines (desktop) */}
        <path
          className="cs-dash-line hidden lg:block"
          d="M610 180 C760 95, 960 110, 1120 185"
          stroke="#F0C6A8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />
        <path
          className="cs-dash-line hidden lg:block"
          d="M470 760 C660 830, 920 820, 1160 735"
          stroke="#F0C6A8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />
      </svg>

      {/* Soft bottom feather so peach waves melt seamlessly into #FFFBF7 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-b from-transparent to-[#FFFBF7]"
      />

      {/* Main grid */}
      <div className="cs-content relative z-10 mx-auto grid max-w-[1620px] items-center gap-12 px-6 md:px-10 lg:grid-cols-[1fr_auto] lg:gap-12">
        {/* Left column */}
        <div className="flex flex-col items-start">
          <span className="cs-pill inline-flex items-center rounded-full border border-[#F5D9C3] bg-[#FFEFE2] px-4 py-1.5 text-sm font-semibold text-[#1E1B18]">
            A Smarter, Simpler
          </span>

          <h2 className="cs-headline mt-4 text-4xl font-extrabold tracking-tight text-[#1E1B18] sm:text-5xl xl:text-[50px] xl:leading-[1.05] xl:whitespace-nowrap">
            Classroom <span className="text-[#FF6B2C]">Experience</span>
          </h2>

          <div className="cs-underline mt-4 h-1.5 w-16 rounded-full bg-[#FF6B2C]" />

          <p className="cs-copy mt-5 max-w-[34ch] text-base leading-relaxed text-[#6E655F] sm:text-lg">
            Mikan keeps your classes organized and your deadlines in sight.
          </p>

          <div className="cs-mascot relative mt-8 flex w-full max-w-[340px] flex-col items-center self-center lg:self-start lg:pl-6">
            <Image
              src="/pose-a.png"
              alt="Mikan the cat mascot waving with a flask and magnifying glass"
              width={381}
              height={458}
              className="relative z-10 h-auto w-[250px] object-contain drop-shadow-[0_14px_20px_rgba(30,27,24,0.12)] sm:w-[290px]"
            />
            <div
              aria-hidden="true"
              className="-mt-3 h-5 w-48 rounded-full bg-[#1E1B18]/10 blur-sm"
            />
          </div>
        </div>

        {/* Right side: 3 equal white cards */}
        <div className="grid justify-items-center gap-6 sm:grid-cols-3 lg:justify-items-end">
          {CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="cs-card flex w-full max-w-[300px] flex-col items-center justify-between rounded-3xl border border-[#F5DDD0] bg-[#FFFFFF] px-6 py-8 text-center shadow-[0_16px_38px_rgba(30,27,24,0.06)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] sm:min-h-[440px] xl:w-[300px]"
            >
              <div className="flex h-[185px] items-center justify-center">
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.isIcon ? 140 : 210}
                  height={card.isIcon ? 140 : 210}
                  className={
                    card.isIcon
                      ? "h-[132px] w-[132px] rounded-3xl bg-[#FF6B2C] object-contain shadow-sm"
                      : "h-[175px] w-auto object-contain"
                  }
                />
              </div>

              <div className="mt-4 space-y-2.5">
                <h3 className="text-xl font-extrabold leading-snug text-[#1E1B18]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6E655F]">
                  {card.body}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mt-6 h-1 w-10 rounded-full bg-[#FF6B2C]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
