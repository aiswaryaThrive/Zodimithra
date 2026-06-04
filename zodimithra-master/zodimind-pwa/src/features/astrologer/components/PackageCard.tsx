
import { Button } from "@/components/ui/button"
import { CalendarDays, Video } from "lucide-react"
import { cn } from "@/lib/utils"

export type PackageInfo = {
  id: string
  title: string
  priceINR: number
  sessionsCount: number
  validityDays: number
  rating: number
  imageUrl?: string
  cta?: string
}

export function PackageCard({ item, className }: { item: PackageInfo; className?: string }) {
  const {
    title,
    priceINR,
    sessionsCount,
    validityDays,
    // rating,
    imageUrl,

    cta = "Subscribe",
  } = item



  return (
    <div className={cn("w-full rounded-xl border border-border/70 bg-[#FFFFFF33] backdrop-blur-sm shadow-sm", className)}>
      <div className="flex items-start gap-4 p-4 md:p-5">
        <div className=" w-[96px] h-[184px] overflow-hidden rounded-xl border border-border/20">
          <img
            src={"/meditation.png"}
            alt={`Preview of ${title}`}
            className="object-cover w-full h-full"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-background font-semibold text-pretty">{title}</h3>
            {/* <StarRating rating={rating} aria-label={`${rating} out of 5 stars`} /> */}
          </div>

          <div className="mt-1 text-lg text-background font-semibold">₹{priceINR.toLocaleString("en-IN")}</div>

          <ul className="mt-3 grid gap-2 text-sm text-background">
            <li className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              <span>{sessionsCount} Live Zoom Sessions</span>
            </li>
            <li className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>Valid for {validityDays} days</span>
            </li>
          </ul>

          <div className="mt-3 flex justify-end">
            <Button
              variant="secondary"
              className={cn(
                "rounded-full bg-card text-foreground w-full",
                "border border-border/80 shadow-none",
                "hover:bg-accent hover:text-accent-foreground",
              )}
              aria-label={cta}
            >
              {cta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
