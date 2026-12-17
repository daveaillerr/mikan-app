"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, X } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { href: "/showcase", label: "Features" },
  { href: "/people", label: "People" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40 bg-transparent">
      <div className="mx-auto flex max-w-[1325px] items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#1E1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18]"
        >
          <Image
            src="/android-icon-foreground.png"
            alt="Mikan logo"
            width={48}
            height={48}
          />
          <span>Mikan</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1B18] ${
                  active
                    ? "text-[#1E1B18] underline decoration-[#FF6B2C] decoration-2 underline-offset-8"
                    : "text-[#1E1B18]/80 hover:text-[#1E1B18]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href="https://github.com/daveaillerr/mikan-app"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E6E0DA] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#1E1B18] shadow-sm transition-colors hover:border-[#1E1B18]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#6E655F]" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg border border-[#E6E0DA] bg-[#FFFFFF] p-2 text-[#1E1B18] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#E6E0DA] bg-[#FFFBF7] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1 text-base font-medium text-[#1E1B18]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/daveaillerr/mikan-app"
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E0DA] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#1E1B18]"
            >
              View on GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
