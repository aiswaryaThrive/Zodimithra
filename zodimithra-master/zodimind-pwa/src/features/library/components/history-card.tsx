import { cn } from "@/lib/utils"

type AstroCardProps = {
  author: string
  subtitle?: string
  dateLabel: string
  imageSrc: string
  className?: string
}

export function HistoryCard({
  author,
  subtitle = "Vedic Astrology • Spiritual Healing",
  dateLabel,
  imageSrc,
  className,
}: AstroCardProps) {
  return (
    <article
      className={cn(
        "rounded-[28px]  bg-[#FFFFFF33] shadow-sm backdrop-blur",
        "px-4 py-4 md:px-6 md:py-5",
        className,
      )}
      role="group"
      aria-label={`Profile card for ${name}`}
    >
      <div className="flex items-center gap-4">
        <img
          src={imageSrc || "/placeholder.svg"}
          alt={`${name} portrait`}
          width={96}
          height={96}
          className="h-24 w-24 rounded-3xl object-cover"
          crossOrigin="anonymous"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-pretty text-2xl font-semibold leading-tight text-foreground">{author}</h3>
          <p className="mt-1 text-sm text-background">{subtitle}</p>

          <div className="mt-4 flex items-center justify-between">
            <div
              className={cn(
                "inline-flex items-center rounded-full border border-border px-4 py-1",
                "text-sm font-medium text-background",
                "hover:bg-background/80 transition-colors",
              )}
              aria-label={`Open chat history with ${name}`}
            >
              Chat History
            </div>
            <span className="text-sm text-muted-foreground" aria-label={`Last chat date ${dateLabel}`}>
              {dateLabel}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
