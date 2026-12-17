"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Feature, FeatureRole, FeatureArea, BuildStatus } from "@/data/mikan";

export function ShowcaseFilter({ features }: { features: Feature[] }) {
  const [role, setRole] = useState<FeatureRole | "All">("All");
  const [area, setArea] = useState<FeatureArea | "All">("All");
  const [status, setStatus] = useState<BuildStatus | "All">("All");

  const filtered = features.filter((f) => {
    if (role !== "All" && f.role !== role) return false;
    if (area !== "All" && f.area !== area) return false;
    if (status !== "All" && f.status !== status) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4 rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-4">
        <div className="space-y-1.5">
          <label htmlFor="filter-role" className="block text-xs font-semibold text-[#6E655F]">
            Role
          </label>
          <select
            id="filter-role"
            value={role}
            onChange={(e) => setRole(e.target.value as FeatureRole | "All")}
            className="rounded-lg border border-[#E6E0DA] bg-[#FFFBF7] px-3 py-1.5 text-sm text-[#1E1B18]"
          >
            <option value="All">All roles</option>
            <option value="Teacher">Teacher</option>
            <option value="Student">Student</option>
            <option value="Both">Both</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-area" className="block text-xs font-semibold text-[#6E655F]">
            Area
          </label>
          <select
            id="filter-area"
            value={area}
            onChange={(e) => setArea(e.target.value as FeatureArea | "All")}
            className="rounded-lg border border-[#E6E0DA] bg-[#FFFBF7] px-3 py-1.5 text-sm text-[#1E1B18]"
          >
            <option value="All">All areas</option>
            <option value="Auth & Classes">Auth &amp; Classes</option>
            <option value="Feed & Alerts">Feed &amp; Alerts</option>
            <option value="Files & Work">Files &amp; Work</option>
            <option value="Reliability">Reliability</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-status" className="block text-xs font-semibold text-[#6E655F]">
            Build status
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as BuildStatus | "All")}
            className="rounded-lg border border-[#E6E0DA] bg-[#FFFBF7] px-3 py-1.5 text-sm text-[#1E1B18]"
          >
            <option value="All">All statuses</option>
            <option value="Prototype">Prototype</option>
            <option value="TBC">TBC</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-8 text-center text-sm text-[#6E655F]">
          No features match those filters.
        </p>
      ) : (
        <div className="divide-y divide-[#E6E0DA] rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF]">
          {filtered.map((feature) => (
            <Link
              key={feature.slug}
              href={`/showcase/${feature.slug}`}
              className="group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#FFF0E6]/40 sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-[#1E1B18] group-hover:underline">
                    {feature.title}
                  </h2>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      feature.status === "Prototype"
                        ? "bg-[#FFF0E6] text-[#1E1B18]"
                        : "bg-[#E6E0DA] text-[#1E1B18]"
                    }`}
                  >
                    {feature.status}
                  </span>
                  <span className="font-mono text-xs text-[#6E655F]">
                    {feature.role}
                  </span>
                </div>
                <p className="text-sm text-[#6E655F]">{feature.hook}</p>
                <p className="font-mono text-xs text-[#6E655F]">
                  {feature.sourceFolder} · {feature.stack.join(", ")}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6E655F] transition-transform group-hover:translate-x-1 group-hover:text-[#1E1B18]" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
