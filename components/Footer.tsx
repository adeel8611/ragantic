import Logo from "./Logo";
import { SOCIAL_LINKS } from "@/lib/site";

const columns = [
  {
    heading: "Quick Links",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Solutions", href: "/#solutions" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "AI & LLM Solutions", href: "/#services" },
      { label: "Automation", href: "/#services" },
      { label: "Web Development", href: "/#services" },
      { label: "Cloud & DevOps", href: "/#services" },
    ],
  },
  {
    heading: "Social",
    links: SOCIAL_LINKS,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg py-16 text-muted">
      <div className="container-content">
        <div className="grid items-start gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="-mt-1">
            <Logo invert />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              An AI &amp; software engineering studio building intelligent
              systems that scale with serious companies.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-semibold text-text-invert">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(col.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="text-sm text-muted transition-colors hover:text-text-invert"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-dark pt-6 text-sm sm:flex-row sm:items-center">
          <p>© 2026 RagenticStack. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-text-invert">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-text-invert">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
