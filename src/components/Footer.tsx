import Link from "next/link";
import { SITE } from "@/data/mikan";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E6E0DA] bg-[#FFF5EC] pt-[56px] pb-[48px] text-sm text-[#6E655F] md:min-h-[200px] md:pt-[80px] md:pb-[72px]">
      {/* Soft waves in the bottom corners */}
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 w-full md:h-24"
      >
        <path
          d="M0 120 L0 60 C130 56, 230 88, 340 120 Z"
          fill="#FFE8D6"
        />
        <path
          d="M1440 120 L1440 60 C1310 56, 1210 88, 1100 120 Z"
          fill="#FFE8D6"
        />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1620px] flex-col gap-[32px] px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="space-y-4">
          <p className="font-bold text-[#1E1B18]">
            {SITE.name} — {SITE.tagline}
          </p>
          <p>{SITE.status}.</p>
          <p>
            Built by {SITE.developer} ·{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-[44px] items-center underline decoration-[#E6E0DA] underline-offset-4 hover:text-[#1E1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] md:min-h-0"
            >
              {SITE.email}
            </a>{" "}
            · {SITE.license} License
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#1E1B18]"
        >
          <Link
            href="/press-kit"
            className="inline-flex min-h-[44px] items-center hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] md:min-h-0"
          >
            Press Kit
          </Link>
          <span aria-hidden="true" className="h-3.5 w-px bg-[#E6E0DA]" />
          <Link
            href="/about"
            className="inline-flex min-h-[44px] items-center hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] md:min-h-0"
          >
            About
          </Link>
          <span aria-hidden="true" className="h-3.5 w-px bg-[#E6E0DA]" />
          <a
            href="https://github.com/daveaillerr/mikan-app"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center hover:text-[#D1480F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] md:min-h-0"
          >
            GitHub Repo
          </a>
        </nav>
      </div>
    </footer>
  );
}
