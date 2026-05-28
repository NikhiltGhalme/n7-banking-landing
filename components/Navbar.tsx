"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { N7Logo } from "./ui/Logo";
import { Button } from "./ui/Button";

const NAV = [
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#insights" },
  { label: "About Us", href: "#footer" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-ink-950/70 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <nav className="flex h-16 items-center justify-between md:h-20">
          <Link href="#top" aria-label="N7 home" className="flex items-center">
            <N7Logo className="h-5 md:h-6 w-auto" />
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button variant="outline" className="!py-2.5 !px-4">
              Request Demo
            </Button>
          </div>

          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid place-items-center rounded-md border border-white/15 p-2 md:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </nav>

        {/* mobile sheet */}
        <div
          className={`md:hidden grid overflow-hidden transition-all duration-300 ${
            open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <ul className="flex flex-col gap-1 border-t border-white/5 pt-4">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2 py-3 text-sm uppercase tracking-[0.22em] text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Button variant="primary" className="w-full">
                  Request Demo
                </Button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
