import type { Metadata } from "next";
import { ROLES } from "@/data/mikan";

export const metadata: Metadata = {
  title: "People & Roles",
  description:
    "Clear separation of what Teachers, Students, and the Solo Developer can do in Mikan.",
};

export default function PeoplePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-14">
      <header className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-extrabold text-[#1E1B18] sm:text-4xl">
          People &amp; Roles
        </h1>
        <p className="text-base text-[#6E655F]">
          Mikan keeps Teacher, Student, and Solo Developer capabilities clearly
          separated. Roles are chosen once at onboarding and fixed in v1.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {ROLES.map((role) => (
          <section
            key={role.title}
            className="rounded-2xl border border-[#E6E0DA] bg-[#FFFFFF] p-6"
          >
            <h2 className="text-xl font-bold text-[#1E1B18]">{role.title}</h2>
            <p className="mt-1.5 text-sm text-[#6E655F]">{role.summary}</p>
            <ul className="mt-5 list-disc space-y-2 pl-4 text-sm text-[#1E1B18]">
              {role.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
