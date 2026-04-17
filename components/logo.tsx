interface LogoProps {
  variant?: "light" | "dark"
  className?: string
  showIcon?: boolean
}

export function Logo({ variant = "dark", className = "", showIcon = true }: LogoProps) {
  const textColor = variant === "light" ? "text-primary-foreground" : "text-foreground"
  const accentColor = variant === "light" ? "text-primary-foreground/70" : "text-accent"
  const iconBg = variant === "light" ? "bg-primary-foreground/10" : "bg-accent/10"
  const iconStroke = variant === "light" ? "stroke-primary-foreground" : "stroke-accent"

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showIcon && (
        <div className={`relative w-10 h-10 ${iconBg} flex items-center justify-center`}>
          {/* Wood grain inspired mark */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={iconStroke}
            strokeWidth="1.5"
          >
            {/* Stylized wood grain / tree rings */}
            <path d="M12 3v18" strokeLinecap="round" />
            <path d="M12 6c-3 0-5 2-5 6s2 6 5 6" strokeLinecap="round" />
            <path d="M12 8c-2 0-3 1.5-3 4s1 4 3 4" strokeLinecap="round" />
            <path d="M12 6c3 0 5 2 5 6s-2 6-5 6" strokeLinecap="round" />
            <path d="M12 8c2 0 3 1.5 3 4s-1 4-3 4" strokeLinecap="round" />
          </svg>
        </div>
      )}
      <div className="flex flex-col leading-none">
        <span className={`text-2xl font-semibold tracking-wide ${textColor}`}>
          Escazu
        </span>
        <span className={`text-sm uppercase tracking-[0.25em] ${accentColor} font-medium`}>
          WoodWorks
        </span>
      </div>
    </div>
  )
}
