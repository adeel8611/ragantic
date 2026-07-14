"use client";

import { useState } from "react";
import Logo from "./Logo";
import { CALENDAR_BOOKING_URL } from "@/lib/site";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/#why" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border"
      style={{
        backdropFilter: "blur(14px) saturate(180%)",
        WebkitBackdropFilter: "blur(14px) saturate(180%)",
        backgroundColor: "rgba(255,255,255,0.72)",
      }}
    >
      <nav className="container-content flex h-[68px] items-center justify-between gap-6">
        <a href="/" aria-label="ReganticStack home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            className="hidden h-10 items-center whitespace-nowrap rounded-btn bg-primary px-4 text-sm font-semibold text-text-invert transition-colors hover:bg-accent sm:inline-flex"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-btn border border-border text-primary md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-border bg-white/95 backdrop-blur transition-[max-height] duration-300 ease-out md:hidden ${
          open ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <ul className="container-content space-y-1 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-btn px-3 py-3 text-base font-medium text-slate-600 transition-colors hover:bg-bg-subtle hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-btn bg-primary px-4 text-sm font-semibold text-text-invert transition-colors hover:bg-accent"
            >
              Book Consultation
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
