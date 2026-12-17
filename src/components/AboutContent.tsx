"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AlertCircle, Compass, Eye, ExternalLink, Sparkles } from "lucide-react";
import { SITE } from "@/data/mikan";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    icon: AlertCircle,
    label: "The problem",
    text: "School portals bury urgent updates, and group chats bury files and deadlines.",
  },
  {
    icon: Compass,
    label: "The mission",
    text: "A fast, clutter-free classroom that holds up on weak campus connections, so fewer deadlines are missed.",
  },
  {
    icon: Eye,
    label: "The vision",
    text: "A pocket classroom students enjoy opening every day.",
  },
];

const FACTS = [
  { label: "Developer", value: SITE.developer, href: null },
  { label: "Contact", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Build status", value: "Prototype, Android mobile only", href: null },
  { label: "Demo / APK", value: SITE.demoApk, href: null },
  {
    label: "Repository",
    value: "https://github.com/daveaillerr/mikan-app",
    href: "https://github.com/daveaillerr/mikan-app",
  },
  { label: "License", value: SITE.license, href: null },
];

export function AboutContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Short load entrance for above-the-fold heading & mascot
        gsap.from(".ab-hero-rise", {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".ab-mascot", {
          y: 26,
          scale: 0.94,
          opacity: 0,
          duration: 0.55,
          delay: 0.12,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        });

        // Scroll-driven rows arriving in order
        gsap.from(".ab-row", {
          y: 20,
          opacity: 0,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-rows-group",
            start: "top 95%",
            end: "top 58%",
            scrub: true,
          },
        });

        // Phone frame subtle scrub lift
        gsap.from(".ab-phone", {
          y: 22,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-phone",
            start: "top 95%",
            end: "top 55%",
            scrub: true,
          },
        });

        // Project Facts filling row by row
        gsap.from(".ab-fact-row", {
          y: 14,
          opacity: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-facts",
            start: "top 95%",
            end: "top 62%",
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
      className="mx-auto max-w-[1325px] px-6 py-10 md:px-10 md:py-14"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-8">
        {/* 1. Heading (mobile: 1st, desktop: left col row 1) */}
        <header className="order-1 space-y-3 lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <p className="ab-hero-rise inline-flex items-center gap-2 rounded-full border border-[#F3DFD0] bg-[#FFF2E8] px-3.5 py-1 text-xs font-semibold text-[#1E1B18]">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
            <span>Android prototype</span>
          </p>
          <h1 className="ab-hero-rise text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-[#1E1B18] sm:text-5xl">
            About Mikan
            <span className="mt-1 block text-[#FF6B2C]">Never Miss a Drop.</span>
          </h1>
        </header>

        {/* 2. Mascot & Phone illustration (mobile: 2nd, desktop: right col rows 1-2) */}
        <div className="order-2 flex flex-col items-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="relative flex w-full max-w-[540px] items-end justify-center overflow-hidden rounded-3xl bg-[#FFF2E6] px-4 pt-8 pb-6 sm:px-8">
            {/* Soft peach accent blob */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#FFE2C8]/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#FFE7D3]/80"
            />

            {/* Mascot (top-right winking pose from mikan-poses.png) */}
            <div className="ab-mascot relative z-20 -mr-4 shrink-0 self-end sm:-mr-2">
              <Image
                src="/pose-wink.png"
                alt="Mikan the cat winking beside a phone showing a demo class feed"
                width={371}
                height={476}
                priority
                className="h-44 w-auto object-contain drop-shadow-[0_10px_18px_rgba(30,27,24,0.12)] sm:h-56"
              />
            </div>

            {/* Phone frame showing demo3.jpeg */}
            <div className="ab-phone relative z-10 w-[180px] shrink-0 overflow-hidden rounded-[28px] border-[5px] border-[#1E1B18] bg-[#1E1B18] shadow-[0_18px_36px_rgba(30,27,24,0.14)] sm:w-[205px]">
              <Image
                src="/demo3.jpeg"
                alt="Mikan Android app class feed screenshot"
                width={848}
                height={1878}
                priority
                className="h-auto w-full rounded-[22px] object-cover"
              />
            </div>
          </div>

          <p className="mt-3 text-center text-xs font-medium text-[#6E655F]">
            Interface illustration, demo data
          </p>
          <p className="mt-1 text-center text-xs font-semibold text-[#1E1B18]">
            Solo developer project
          </p>
        </div>

        {/* 3. Three rows: problem, mission, vision (mobile: 3rd, desktop: left col row 2) */}
        <section
          aria-label="Problem, mission, and vision"
          className="ab-rows-group order-3 space-y-5 lg:col-span-6 lg:col-start-1 lg:row-start-2"
        >
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="ab-row flex items-start gap-3.5 rounded-2xl border border-[#F3DFD0] bg-[#FFFFFF] p-4 shadow-xs"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E6] text-[#D1480F]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-extrabold text-[#1E1B18]">
                    {item.label}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E655F]">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* 4. Project Facts panel (mobile: 4th, desktop: left col row 3) */}
        <section
          aria-labelledby="project-facts-heading"
          className="ab-facts order-4 rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-6 shadow-xs lg:col-span-6 lg:col-start-1 lg:row-start-3"
        >
          <h2 id="project-facts-heading" className="text-lg font-extrabold text-[#1E1B18]">
            Project Facts
          </h2>
          <dl className="mt-4 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
            {FACTS.map((fact) => (
              <div key={fact.label} className="ab-fact-row min-w-0">
                <dt className="text-xs font-medium text-[#6E655F]">{fact.label}</dt>
                <dd className="mt-0.5 break-words font-semibold text-[#1E1B18]">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      target={fact.href.startsWith("http") ? "_blank" : undefined}
                      rel={fact.href.startsWith("http") ? "noreferrer" : undefined}
                      className="break-all underline decoration-[#E6E0DA] underline-offset-4 hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1B18]"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

      </div>
    </div>
  );
}
