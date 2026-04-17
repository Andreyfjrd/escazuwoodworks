interface WoodAccentProps {
  variant?: "horizontal" | "vertical" | "corner"
  className?: string
}

export function WoodAccent({ variant = "horizontal", className = "" }: WoodAccentProps) {
  if (variant === "horizontal") {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <svg
          className="w-full h-2"
          viewBox="0 0 400 8"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="woodGrain" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0" />
              <stop offset="20%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.3" />
              <stop offset="50%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.6" />
              <stop offset="80%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 4 Q100 2 200 4 T400 4" stroke="url(#woodGrain)" strokeWidth="1" fill="none" />
          <path d="M0 6 Q100 4 200 6 T400 6" stroke="url(#woodGrain)" strokeWidth="0.5" fill="none" opacity="0.5" />
        </svg>
      </div>
    )
  }

  if (variant === "vertical") {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <svg
          className="w-2 h-full"
          viewBox="0 0 8 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="woodGrainV" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0" />
              <stop offset="20%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.4" />
              <stop offset="50%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.6" />
              <stop offset="80%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M4 0 Q2 50 4 100 T4 200" stroke="url(#woodGrainV)" strokeWidth="1" fill="none" />
        </svg>
      </div>
    )
  }

  // Corner accent
  return (
    <div className={`relative ${className}`}>
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        className="opacity-40"
      >
        <defs>
          <linearGradient id="woodCorner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="oklch(0.48 0.07 50)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 L120 0 L120 8 Q60 8 8 60 L8 120 L0 120 Z" fill="url(#woodCorner)" />
        <path d="M20 0 Q20 20 40 20" stroke="oklch(0.48 0.07 50)" strokeWidth="1" fill="none" opacity="0.3" />
        <path d="M40 0 Q40 40 80 40" stroke="oklch(0.48 0.07 50)" strokeWidth="1" fill="none" opacity="0.2" />
      </svg>
    </div>
  )
}
