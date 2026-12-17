"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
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
        const trigger = {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };

        gsap.to(".h-scroll-pill", { y: -36, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-headline", { y: -88, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-desc", { y: -52, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-status", { y: -38, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-ctas", { y: -24, ease: "none", scrollTrigger: trigger });

        gsap.to(".h-scroll-mascot", {
          y: -46,
          scale: 0.91,
          rotate: -4,
          ease: "none",
          scrollTrigger: trigger,
        });

        gsap.to(".h-scroll-wash", { y: 24, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-shape-top", { y: -42, x: 18, ease: "none", scrollTrigger: trigger });
        gsap.to(".h-scroll-shape-front", { y: 48, x: -24, ease: "none", scrollTrigger: trigger });

        gsap.to(".h-scroll-shape-expand", {
          scale: 3.2,
          y: 110,
          opacity: 0,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: trigger,
        });

        gsap.to(".h-scroll-fg", {
          opacity: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "35% top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      data-offscreen={offscreen ? "true" : "false"}
      className={styles.heroSection}
    >
      {/* Background organic orange shapes & small circles (desktop) */}
      <div
        className={`${styles.heroBg} ${styles.loadShapes} hidden md:block`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Soft warm peach wash on the left/center */}
          <g className="h-scroll-wash">
            <path
              d="M0 110 C220 90, 420 140, 560 280 C700 420, 620 640, 420 740 L0 740 Z"
              fill="#FFF0E4"
            />
            <path
              className={styles.idleShapeB}
              d="M390 120 C520 40, 740 40, 880 150 C1020 260, 1000 540, 820 680 C640 780, 410 720, 350 540 C290 360, 290 190, 390 120 Z"
              fill="#FFE6D3"
              opacity="0.7"
            />
          </g>

          {/* Top-right warm orange shapes extending behind the header */}
          <g className="h-scroll-shape-top">
            <path
              className={styles.idleShapeA}
              d="M980 -40 C1090 -40, 1280 -20, 1440 0 L1440 520 C1310 560, 1140 520, 1030 410 C920 300, 880 80, 980 -40 Z"
              fill="#FFA05C"
              opacity="0.85"
            />
          </g>

          {/* Largest orange shape: expands on scroll to transition into next section */}
          <g className="h-scroll-shape-expand">
            <path
              className={styles.idleShapeB}
              d="M840 160 C960 60, 1190 70, 1340 180 C1450 260, 1460 440, 1370 570 C1270 700, 1010 710, 880 590 C750 470, 720 260, 840 160 Z"
              fill="#FF7B33"
            />
          </g>

          <g className="h-scroll-shape-front">
            <path
              className={styles.idleShapeA}
              d="M1110 210 C1220 140, 1380 160, 1440 250 L1440 620 C1320 650, 1170 610, 1090 500 C1010 390, 1010 270, 1110 210 Z"
              fill="#FF6B2C"
              opacity="0.85"
            />
          </g>

          {/* Small decorative circles drifting upward at different speeds */}
          <circle className={styles.idleCircleSlow} cx="14" cy="360" r="24" fill="#FFD9BE" opacity="0.85" />
          <circle className={styles.idleCircleMed} cx="48" cy="145" r="8" fill="#FFE2CC" />
          <circle className={styles.idleCircleSlow} cx="520" cy="135" r="10" fill="#FFE2CC" />
          <circle className={styles.idleCircleMed} cx="755" cy="195" r="12" fill="#FFD3B6" />
          <circle className={styles.idleCircleSlow} cx="1370" cy="610" r="18" fill="#FFD3B6" opacity="0.7" />
        </svg>
      </div>

      {/* Background organic orange shapes & small circles (mobile) */}
      <div
        className={`${styles.heroBg} ${styles.loadShapes} md:hidden`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 390 820"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            className="h-scroll-wash"
            d="M0 90 C140 70, 290 120, 390 220 L390 520 L0 520 Z"
            fill="#FFF0E4"
          />
          <circle className="h-scroll-shape-expand" cx="285" cy="620" r="175" fill="#FF7B33" />
          <circle className="h-scroll-shape-front" cx="330" cy="645" r="130" fill="#FF6B2C" opacity="0.85" />
          <circle cx="12" cy="310" r="16" fill="#FFD9BE" opacity="0.8" />
          <circle cx="340" cy="140" r="10" fill="#FFE2CC" />
        </svg>
      </div>

      {/* Hero foreground content */}
      <div className="h-scroll-fg relative z-10 mx-auto my-auto grid w-full max-w-[1325px] items-center gap-8 px-6 pt-8 pb-8 md:grid-cols-12 md:px-10 md:pt-10 md:pb-12">
        <div className="space-y-5 md:col-span-6">
          <div className="h-scroll-pill">
          </div>

          <div className="h-scroll-headline">
            <h1 className="max-w-[560px] text-balance text-[clamp(44px,6vw,84px)] font-extrabold leading-[0.98] tracking-tight text-[#1E1B18]">
              <span className={`${styles.loadLine1} block`}>Never Miss</span>
              <span className="block text-[#FF6B2C]">
                <span className={`${styles.loadLine2} inline-block`}>a Drop</span>
                <span className={styles.loadDrop}>
                  .
                  <span className={styles.loadRipple} aria-hidden="true" />
                </span>
              </span>
            </h1>
          </div>

          <div className="h-scroll-desc">
            <p
              className={`${styles.loadDesc} max-w-[38ch] text-base leading-relaxed text-[#6E655F] sm:text-lg`}
            >
              A fast, clutter-free classroom app for students and teachers.
            </p>
          </div>

          <div className="h-scroll-status">
            <div
              className={`${styles.loadStatus} inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E6E0DA] bg-[#FFFFFF]/90 px-3 py-1.5 text-[11px] shadow-xs sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 fill-[#2E9E6B]"
              >
                <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.463 11.463 0 0 0-8.94 0L5.65 5.67c-.19-.29-.54-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C3.89 10.97 2.25 13.59 2.02 16.6h19.96c-.23-3.01-1.87-5.63-4.38-7.12zM8.5 14.25c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm7 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
              </svg>
              <span className="font-bold text-[#1E1B18]">Android Prototype</span>
              <span className="h-3.5 w-px bg-[#E6E0DA]" aria-hidden="true" />
              <span className="text-[#6E655F]">Build Status: Prototype</span>
            </div>
          </div>

          <div className="h-scroll-ctas">
            <div className={`${styles.loadCtas} flex flex-wrap items-center gap-6 pt-1`}>
              <Link
                href="/showcase"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF6B2C] px-8 py-3.5 text-sm font-bold text-[#1E1B18] shadow-[0_5px_0_#D1480F] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Explore Features</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1B18] underline decoration-[#1E1B18] underline-offset-4 transition-colors hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="h-scroll-mascot relative flex justify-center md:col-span-6 md:justify-end">
          <div className={styles.loadMascot}>
            <div className={styles.idleMascot}>
              <Image
                src="/hero-mascot.png"
                alt="Mikan the cat beside a phone showing the app's class feed screen"
                width={1536}
                height={1024}
                priority
                className="h-auto w-full max-w-[760px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Wavy bottom edge transitioning cleanly into #FFFBF7 below */}
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={styles.heroWave}
      >
        <path
          d="M0 32 C240 82, 480 68, 720 36 C960 4, 1200 18, 1440 52 L1440 90 L0 90 Z"
          fill="#FFFBF7"
        />
      </svg>
    </section>
  );
}
