"use client";

import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-n7-radial pt-28 pb-20 md:pt-36 md:pb-32"
    >
      {/* background grid & glow */}
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[640px] w-[640px] rounded-full bg-brand-500/15 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-brand-700/15 blur-[160px]" />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="max-w-2xl">
            <h1 className="display text-[44px] font-medium text-white sm:text-[56px] md:text-[68px] lg:text-[72px]">
              The new foundation
              <br />
              of modern banking
            </h1>
            <p className="mt-6 max-w-md text-sm text-white/55 md:text-[15px]">
              We drive innovation and growth, providing seamless customer experience and operational excellence.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button variant="primary">Request Demo</Button>
              <Button variant="outline">Contact Us</Button>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* dashed orbit ring */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 -z-10 h-full w-full text-white/8 animate-pulse-ring"
        fill="none"
      >
        <circle cx="300" cy="300" r="280" stroke="currentColor" strokeDasharray="4 8" />
        <circle cx="300" cy="300" r="210" stroke="currentColor" strokeDasharray="4 8" />
      </svg>

      {/* main illustration card */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1100&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
      </div>

      {/* floating activity card */}
      <div className="absolute -left-4 top-6 hidden w-64 rounded-xl border border-white/10 bg-ink-900/80 p-4 shadow-card backdrop-blur-md animate-float-y sm:block">
        <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Recent activity</p>
        <div className="mt-3 space-y-3">
          {[
            { name: "To Jin", note: "Work", amount: "-$59", neg: true },
            { name: "From Google", note: "Salary", amount: "+$859" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500/20 text-brand-400">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                    <circle cx="5" cy="5" r="5" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs text-white">{row.name}</span>
                  <span className="block text-[10px] text-white/45">{row.note}</span>
                </span>
              </div>
              <span className={`text-xs ${row.neg ? "text-rose-400" : "text-emerald-400"}`}>
                {row.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* floating balance card */}
      <div className="absolute -right-2 -bottom-4 w-56 rounded-xl border border-white/10 bg-ink-900/85 p-4 shadow-card backdrop-blur-md animate-float-y [animation-delay:1.2s]">
        <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Total balance</p>
        <p className="mt-2 display text-2xl font-medium text-white">$42,295.00 <span className="text-xs text-white/45">USD</span></p>
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[40, 60, 55, 75, 90, 65, 80].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`w-3 rounded-sm ${i === 4 ? "bg-brand-500" : "bg-white/10"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
