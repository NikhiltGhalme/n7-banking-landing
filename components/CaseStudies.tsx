"use client";

import { useState } from "react";
import { DiamondMark } from "./ui/Logo";
import { Reveal } from "./ui/Reveal";

const CASES = [
  { brand: "Zoomerr", title: "How we help brand reach out to more people" },
  { brand: "Flytrip", title: "Bringing instant onboarding to a digital-first travel bank" },
  { brand: "Verdo", title: "Re-platforming a regional bank in 9 months" },
  { brand: "Mintly", title: "Scaling card issuance with a cloud-native core" },
];

export function CaseStudies() {
  const [active, setActive] = useState(1);

  return (
    <section className="relative bg-ink-950 py-24 md:py-28">
      <div className="container">
        <Reveal>
          <h2 className="display text-center text-3xl text-white sm:text-4xl md:text-[44px]">
            Our Case Studies
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 max-w-5xl">
          <Reveal>
            <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 md:p-10">
              <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
                <div className="grid aspect-square place-items-center rounded-xl bg-ink-900/80">
                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <DiamondMark key={i} className="h-12 w-12 sm:h-16 sm:w-16" />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow">Getting Started</p>
                  <h3 className="display mt-3 text-2xl text-white md:text-[34px]">
                    {CASES[active].title}
                  </h3>
                  <p className="mt-5 flex items-center gap-3 text-sm text-white/60">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-gradient text-white">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M3 6l3-3 3 6" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {CASES[active].brand}
                  </p>
                  <button className="mt-7 inline-flex h-11 items-center justify-center rounded-md border border-white/15 px-6 text-[11px] uppercase tracking-[0.22em] text-white/80 transition-all hover:border-white/40 hover:text-white w-full md:w-auto">
                    Read more
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                aria-label="Previous case"
                onClick={() => setActive((v) => (v - 1 + CASES.length) % CASES.length)}
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-400/60 text-brand-400 transition-all hover:border-brand-400 hover:bg-brand-400/10"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M12 7H2m0 0l4-4m-4 4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="flex items-center gap-2">
                {CASES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Case ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active ? "w-8 bg-white" : "w-2 bg-white/25"
                    }`}
                  />
                ))}
              </div>
              <button
                aria-label="Next case"
                onClick={() => setActive((v) => (v + 1) % CASES.length)}
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-400/60 text-brand-400 transition-all hover:border-brand-400 hover:bg-brand-400/10"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <a href="#" className="link-arrow">
              View all
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
