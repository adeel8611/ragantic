import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-subtle px-6 text-center">
      <Link href="/" aria-label="RagenticStack home" className="mb-10">
        <Logo />
      </Link>
      <p className="font-display text-[clamp(4rem,12vw,7rem)] font-bold leading-none tracking-tight text-primary">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-primary">
        This page wandered off
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The page you’re looking for doesn’t exist or has moved. Let’s get you
        back on track.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-btn bg-primary px-5 text-sm font-semibold text-text-invert transition-colors hover:bg-accent"
        >
          Back to home
        </Link>
        <Link
          href="/#contact"
          className="inline-flex h-11 items-center rounded-btn border border-border bg-white px-5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
        >
          Contact us
        </Link>
      </div>
    </main>
  );
}
