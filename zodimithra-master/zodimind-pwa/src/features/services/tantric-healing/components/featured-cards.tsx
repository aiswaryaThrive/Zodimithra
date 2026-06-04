
import { cn } from "@/lib/utils"

type FeaturedCardProps = {
  iconSrc: string
  iconAlt: string
  title: string
  description: string
  className?: string
}

export function FeaturedCard({ iconSrc, iconAlt, title, description, className }: FeaturedCardProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-border/60 bg-[#FFFFFF33] backdrop-blur relative",
        "px-4 py-5  sm:px-6 sm:py-6 shadow-sm ",
        className,
      )}
      aria-labelledby="featured-title"
    >
      <div className="flex w-full flex-col items-center gap-4 ">
        <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 rounded-xl border border-border/50  ">
          <img
            src={iconSrc || "/placeholder.svg"}
            alt={iconAlt}
            width={64}
            height={64}
            className="h-[100px] w-[100px] rounded-xl object-cover"
          />
        </div>

        <div className="w-full rounded-xl px-4 py-5 text-center pt-12">
          <h2 id="featured-title" className="text-base font-semibold text-background">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-4 text-background">{description}</p>
        </div>
      </div>
    </section>
  )
}
