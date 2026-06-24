import type { ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-border bg-bg-subtle py-16">
          <div className="container-content">
            <a
              href="/"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-primary"
            >
              ← Back home
            </a>
            <h1 className="mt-5 font-display text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-primary">
              {title}
            </h1>
            <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>
          </div>
        </section>

        <section className="py-section">
          <div className="container-content max-w-3xl">
            <div className="space-y-5 text-slate-600 [&_a]:text-accent [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-primary [&_li]:leading-relaxed [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {children}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
