import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { FEATURES, SITE } from "@/data/mikan";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) return { title: "Feature Not Found" };
  return {
    title: feature.title,
    description: feature.hook,
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  return (
    <>
      <div
        aria-hidden="true"
        className="scroll-progress fixed left-0 top-0 z-50 h-1 w-full bg-[#FF6B2C]"
      />
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-14">
      <Link
        href="/showcase"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E655F] hover:text-[#1E1B18]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to all features
      </Link>

      <header className="space-y-4 border-b border-[#E6E0DA] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-[#FFF0E6] px-2 py-0.5 font-semibold text-[#1E1B18]">
            {feature.status}
          </span>
          <span className="rounded border border-[#E6E0DA] px-2 py-0.5 text-[#6E655F]">
            Role: {feature.role}
          </span>
          <span className="rounded border border-[#E6E0DA] px-2 py-0.5 text-[#6E655F]">
            {feature.area}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          {feature.title}
        </h1>
        <p className="text-lg text-[#6E655F]">{feature.hook}</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {feature.numbers.map((num) => (
          <div
            key={num}
            className="rounded-xl border border-[#E6E0DA] bg-[#FFFFFF] p-4 font-mono text-sm font-semibold text-[#1E1B18]"
          >
            {num}
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6E655F]">
            How it behaves
          </h2>
          <p className="text-base leading-relaxed text-[#1E1B18]">
            {feature.behavior}
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6E655F]">
            Constraints &amp; limits
          </h2>
          <p className="text-base leading-relaxed text-[#1E1B18]">
            {feature.constraints}
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6E655F]">
            Stack &amp; source
          </h2>
          <div className="flex flex-wrap gap-2">
            {feature.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#E6E0DA] bg-[#FFFFFF] px-3 py-1 font-mono text-xs text-[#1E1B18]"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="pt-2 font-mono text-xs text-[#6E655F]">
            Source folder: <span className="text-[#1E1B18]">{feature.sourceFolder}</span>
          </p>
          <a
            href={SITE.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#1E1B18] underline decoration-[#FF6B2C] underline-offset-4"
          >
            <FolderGit2 className="h-4 w-4" /> Inspect in repository
          </a>
        </div>
      </section>
      </div>
    </>
  );
}
