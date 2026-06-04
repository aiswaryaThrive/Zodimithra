import { Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"

export type Astrologer = {
  id: string
  name: string
  priceInr: number
  rating: number 
  avatar: string
  discount?: string
  favorite?: boolean
}

export default function AstrologerCard({ astrologer }: { astrologer: Astrologer }) {
  // const { name, priceInr, rating, avatar, discount, favorite } = astrologer
  const navigate=useNavigate();

  return (
    <article className="relative overflow-hidden rounded-2xl bg-[#FFFFFF33] p-2 ring-1 ring-border backdrop-blur-md"  
    onClick={() => {navigate(`/astrologer/${astrologer?.id}`)}}
    >
      {/* {typeof favorite !== "undefined" && (
        <div className="absolute left-3 top-3">
          <span
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-border",
              favorite ? "bg-primary/10 text-primary" : "bg-background/70 text-muted-foreground",
            )}
          >
            <Heart className={cn("h-4 w-4", favorite && "fill-current")} aria-hidden="true" />
          </span>
          <span className="sr-only">{favorite ? "Favorited" : "Not favorited"}</span>
        </div>
      )} */}


      {/* {discount && (
        <div className="pointer-events-none absolute right-3 top-3">
          <span className="inline-flex select-none rounded-md bg-accent px-2 py-1 text-[11px] font-medium text-accent-foreground ring-1 ring-border">
            {discount}
          </span>
        </div>
      )} */}

      <div className="flex items-center gap-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-border">
          <img src={astrologer?.image_url || "/placeholder.svg"} alt={`${astrologer?.name} avatar`} sizes="80px" className="object-cover w-full h-full" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-background leading-tight">{astrologer?.name}</h3>
          <p className="mt-0.5 text-lg font-semibold text-background tracking-tight">
            {"₹"}
            {astrologer?.price_per_minute}
          </p>
          <Rating value={astrologer?.rating} className="mt-1"/>
        </div>

        <div className="self-center">
          <div className="rounded-full px-4 bg-card py-1 text-sm text-foreground">
            Chat
          </div>
        </div>
      </div>
    </article>
  )
}

function Rating({ value = 0, className }: { value?: number; className?: string }) {
  const total = 5
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < value
        return (
          <Star
            key={i}
            className={cn("h-4 w-4", filled ? "text-amber-200 fill-amber-300" : "text-muted-foreground")}
            aria-hidden="true"
          />
        )
      })}
      <span className="sr-only">{`${value} out of 5 stars`}</span>
    </div>
  )
}
