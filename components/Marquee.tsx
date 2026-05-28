const TOKENS = [
  { type: "brand", text: "N7" },
  { type: "text", text: "Say" },
  { type: "emoji", text: "👋" },
  { type: "text", text: "to the new way of banking" },
  { type: "spark" },
  { type: "brand", text: "CB7" },
  { type: "text", text: "Say" },
  { type: "emoji", text: "👋" },
  { type: "spark" },
] as const;

export function Marquee() {
  const items = [...TOKENS, ...TOKENS, ...TOKENS];
  return (
    <div className="relative overflow-hidden bg-white py-5">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap px-6">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t.type === "brand" && (
              <span className="display rounded-md bg-brand-gradient px-3 py-1 text-2xl font-semibold text-white sm:text-3xl">
                {t.text}
              </span>
            )}
            {t.type === "text" && (
              <span className="display text-2xl text-ink-900 sm:text-3xl">{t.text}</span>
            )}
            {t.type === "emoji" && (
              <span className="text-2xl sm:text-3xl">{t.text}</span>
            )}
            {t.type === "spark" && (
              <svg width="22" height="22" viewBox="0 0 22 22" className="text-brand-500">
                <path
                  d="M11 1l1.7 7.3L20 11l-7.3 1.7L11 21l-1.7-8.3L1 11l8.3-1.7Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
