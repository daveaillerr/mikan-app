import type { Metadata } from "next";
import { FolderGit2, Mail } from "lucide-react";
import { OPEN_DECISIONS, SITE } from "@/data/mikan";

export const metadata: Metadata = {
  title: "Join & Feedback",
  description: "Contribute to Mikan, inspect the repository, or send feedback.",
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-5 py-14">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          Contribute &amp; Feedback
        </h1>
        <p className="text-base text-[#6E655F]">
          Mikan is MIT-licensed and built by {SITE.developer}. Contributions,
          bug reports, and scope feedback are welcome.
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-6">
        <h2 className="text-lg font-bold text-[#1E1B18]">
          Open Decisions We&apos;re Exploring
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#1E1B18]">
          {OPEN_DECISIONS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-4">
        <a
          href={SITE.repo}
          target="_blank"
          rel="noreferrer"
          className="tactile-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
        >
          <FolderGit2 className="h-4 w-4" /> Open GitHub Repository
        </a>
        <a
          href={`mailto:${SITE.email}?subject=Mikan%20Feedback`}
          className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#1E1B18]"
        >
          <Mail className="h-4 w-4" /> Email {SITE.email}
        </a>
      </div>
    </div>
  );
}
