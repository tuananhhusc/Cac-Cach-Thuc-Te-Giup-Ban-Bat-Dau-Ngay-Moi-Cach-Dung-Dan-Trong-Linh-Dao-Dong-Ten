interface OrnamentalDividerProps {
  variant?: "chapter" | "end";
  className?: string;
}

export function MonasticCrossIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5V21.5M6.5 8.5H17.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="8.5" r="1.05" fill="currentColor" />
    </svg>
  );
}

/**
 * Minimal archival line-engraving inspired by the historic Jesuit IHS sunburst seal.
 */
export function JesuitSealEmblem({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Delicate outer sunburst rays (12 alternating fine strokes) */}
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.72">
        <path d="M32 3V9" />
        <path d="M32 55V61" />
        <path d="M3 32H9" />
        <path d="M55 32H61" />
        <path d="M11.5 11.5L16 16" />
        <path d="M48 48L52.5 52.5" />
        <path d="M52.5 11.5L48 16" />
        <path d="M16 48L11.5 52.5" />
        <path d="M21 5.8L23.2 10.6" />
        <path d="M40.8 53.4L43 58.2" />
        <path d="M43 5.8L40.8 10.6" />
        <path d="M23.2 53.4L21 58.2" />
      </g>
      {/* Double concentric seal ring */}
      <circle
        cx="32"
        cy="32"
        r="20.5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="32"
        cy="32"
        r="17.5"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.65"
      />
      {/* Slender cross rising above the monogram */}
      <path
        d="M32 18.5V27.5M28.5 22H35.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Classic serif IHS monogram */}
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Georgia, serif"
        fontSize="12.5"
        letterSpacing="1.6"
      >
        IHS
      </text>
      {/* Three quiet dots beneath (traditional three nails motif) */}
      <circle cx="28" cy="44.5" r="0.9" fill="currentColor" opacity="0.8" />
      <circle cx="32" cy="45.8" r="0.9" fill="currentColor" opacity="0.8" />
      <circle cx="36" cy="44.5" r="0.9" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

export function OrnamentalDivider({
  variant = "chapter",
  className = "",
}: OrnamentalDividerProps) {
  if (variant === "end") {
    return (
      <div
        role="separator"
        aria-hidden="true"
        className={`my-16 flex flex-col items-center gap-3.5 ${className}`}
      >
        <div className="flex w-full max-w-[260px] items-center justify-center gap-4">
          <span className="h-px flex-1 bg-border-strong/70" />
          <JesuitSealEmblem className="h-9 w-9 text-gold" />
          <span className="h-px flex-1 bg-border-strong/70" />
        </div>
        <span
          lang="la"
          className="font-serif text-[13px] italic tracking-[0.14em] text-muted-ink"
        >
          Ad Majorem Dei Gloriam
        </span>
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-hidden="true"
      className={`my-12 flex items-center gap-3.5 ${className}`}
    >
      <span className="h-px w-8 bg-gold/60" />
      <MonasticCrossIcon className="h-3.5 w-3.5 text-burgundy/80" />
      <span className="h-px flex-1 bg-hairline" />
    </div>
  );
}
