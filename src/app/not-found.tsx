import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-4 px-5 py-24">
      <span className="font-mono text-xs font-semibold text-[#6E655F]">404</span>
      <h1 className="text-3xl font-extrabold text-[#1E1B18]">
        Page not found
      </h1>
      <p className="text-sm text-[#6E655F]">
        That route does not exist on the Mikan showcase.
      </p>
      <Link
        href="/"
        className="tactile-btn-primary rounded-xl px-4 py-2 text-sm font-semibold"
      >
        Back to Home
      </Link>
    </div>
  );
}
