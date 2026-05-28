const LOGOS = ["SKILLS", "SnowMobile", "Conserve", "AccPasore", "Octerma"];

export function TrustedBy() {
  return (
    <section className="relative border-t border-white/5 bg-ink-950/80 py-8">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/35">
            Trusted by:
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:gap-x-12">
            {LOGOS.map((name) => (
              <li
                key={name}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1.5L12 4.5V9.5L7 12.5L2 9.5V4.5Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
