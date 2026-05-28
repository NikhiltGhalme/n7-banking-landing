type LogoProps = { className?: string; gradient?: boolean };

export function N7Logo({ className = "h-5 w-auto", gradient = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="N7"
    >
      <defs>
        <linearGradient id="n7g" x1="0" y1="0" x2="64" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4DB6FF" />
          <stop offset="0.55" stopColor="#1F7CFF" />
          <stop offset="1" stopColor="#0B53D8" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="22"
        fill={gradient ? "url(#n7g)" : "currentColor"}
        style={{
          fontFamily:
            "Space Grotesk, var(--font-grotesk), Inter, system-ui, sans-serif",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: -0.5,
        }}
      >
        N7
      </text>
    </svg>
  );
}

export function DiamondMark({ className = "h-8 w-8" }: { className?: string }) {
  // Stylised "X" / chakra-like brand mark used in the solutions cards
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dm" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5BB6FF" />
          <stop offset="1" stopColor="#1F7CFF" />
        </linearGradient>
      </defs>
      <path
        d="M16 3.5 L20.2 9.2 L26.5 7.6 L24.9 13.9 L30.6 18 L24.9 22.1 L26.5 28.4 L20.2 26.8 L16 32.5 L11.8 26.8 L5.5 28.4 L7.1 22.1 L1.4 18 L7.1 13.9 L5.5 7.6 L11.8 9.2 Z"
        fill="url(#dm)"
        transform="scale(0.85) translate(2.8 0)"
      />
      <path
        d="M16 11 L18.5 14 L22 13 L21 16.5 L24 19 L21 21.5 L22 25 L18.5 24 L16 27 L13.5 24 L10 25 L11 21.5 L8 19 L11 16.5 L10 13 L13.5 14 Z"
        fill="#02060E"
      />
    </svg>
  );
}

export function DiamondMarkLarge({ className = "h-24 w-24" }: { className?: string }) {
  return <DiamondMark className={className} />;
}
