import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PILOT_TARGETS, SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "Pilot with a Class",
  description:
    "What piloting Mikan involves, pilot goals (not results), and how teachers or students can raise their hand.",
};

export default function PilotPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-5 py-14">
      <header className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          Pilot with a Class
        </h1>
        <p className="text-base text-[#6E655F]">
          {SITE.status}. Designed for university and school classes ready to
          replace noisy group chats.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-6">
          <h2 className="text-lg font-bold text-[#1E1B18]">
            What using Mikan involves
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-4 text-sm text-[#1E1B18]">
            <li>Sign in with Google OAuth (one-time Student or Teacher role).</li>
            <li>Teacher creates a class and shares the 6-character code (e.g. MIK409).</li>
            <li>Students join in seconds and read the newest-first feed.</li>
            <li>Teachers pin urgent alerts (7-day expiry) and share files (&lt; 10 MB).</li>
            <li>Students submit compressed photos (&lt; 350 KB) or docs; teachers grade.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-6">
          <h2 className="text-lg font-bold text-[#1E1B18]">
            Pilot Targets (Goals, Not Results)
          </h2>
          <p className="mt-1 text-xs text-[#6E655F]">
            These are target metrics for an upcoming pilot, not measured outcomes.
          </p>
          <dl className="mt-4 space-y-3">
            {PILOT_TARGETS.map((t) => (
              <div
                key={t.metric}
                className="flex items-baseline justify-between gap-4 border-b border-[#E6E0DA] pb-2 last:border-none"
              >
                <dt className="font-mono text-lg font-bold text-[#1E1B18]">
                  {t.metric}
                </dt>
                <dd className="text-right text-xs text-[#6E655F]">{t.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-[#1E1B18] bg-[#FFF0E6] p-6">
        <h2 className="text-lg font-bold text-[#1E1B18]">
          Raise your hand for a pilot
        </h2>
        <p className="mt-1 text-sm text-[#1E1B18]">
          Email {SITE.developer} with your school or class size (Android
          devices required for the prototype).
        </p>
        <a
          href={`mailto:${SITE.email}?subject=Mikan%20Class%20Pilot`}
          className="tactile-btn-primary mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
        >
          <Mail className="h-4 w-4" /> Contact {SITE.email}
        </a>
      </section>
    </div>
  );
}
