import type { Metadata } from "next";
import { PRESS_COPY, SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Verbatim descriptions, brand colors, typography, and usage rules for Mikan.",
};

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

export default function PressKitPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-5 py-14">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          Press Kit
        </h1>
        <p className="text-base text-[#6E655F]">
          Verbatim copy, brand tokens, and usage rules. Contact:{" "}
          <a href={`mailto:${SITE.email}`} className="underline text-[#1E1B18]">
            {SITE.email}
          </a>
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1E1B18]">Verbatim Copy</h2>
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-5">
            <h3 className="font-mono text-xs font-semibold uppercase text-[#6E655F]">
              35-Word Description
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E1B18]">
              {PRESS_COPY.short35}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-5">
            <h3 className="font-mono text-xs font-semibold uppercase text-[#6E655F]">
              100-Word Description
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E1B18]">
              {PRESS_COPY.long100}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1E1B18]">Brand Colors</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COLORS.map((c) => (
            <div
              key={c.hex}
              className="rounded-xl border border-[#E6E0DA] bg-[#FFFFFF] p-3"
            >
              <div
                className="h-10 w-full rounded-lg border border-[#E6E0DA]"
                style={{ backgroundColor: c.hex }}
              />
              <p className="mt-2 text-xs font-bold text-[#1E1B18]">{c.name}</p>
              <p className="font-mono text-[11px] text-[#6E655F]">{c.hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-5">
          <h2 className="text-lg font-bold text-[#1E1B18]">Typography</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-[#1E1B18]">
            <li>Headings: Plus Jakarta Sans</li>
            <li>Body: Inter</li>
            <li>Join codes &amp; badges: JetBrains Mono</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-5">
          <h2 className="text-lg font-bold text-[#1E1B18]">
            Assets &amp; Usage Rules
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[#1E1B18]">
            <li>
              App icon:{" "}
              <a href="/android-icon-foreground.png" download className="underline">
                android-icon-foreground.png
              </a>
            </li>
            <li>
              Mascot poses:{" "}
              <a href="/mikan_ref1.png" download className="underline">
                mikan_ref1.png
              </a>
              ,{" "}
              <a href="/mikanref_2.png" download className="underline">
                mikanref_2.png
              </a>{" "}
              (do not redraw or restyle).
            </li>
            <li>Use Espresso Ink (#1E1B18) on Tangerine (#FF6B2C) for WCAG AA.</li>
            <li>Do not use Matcha or Marigold for small text on white.</li>
            <li>Only tagline: &ldquo;{SITE.tagline}&rdquo;</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
