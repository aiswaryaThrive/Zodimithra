
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"

type HealerCardProps = {
  name: string
  price: string
  avatarSrc: string
  avatarAlt: string
  showHeart?: boolean
  discountLabel?: string
  className?: string
}

export function HealerCard({
  healer
}: HealerCardProps) {




  const navigate = useNavigate();
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/60 bg-[#FFFFFF33 ] p-4 backdrop-blur shadow-sm",
      )}
      aria-label={`${name} card`}
      onClick={() => { navigate(`/astrologer/${healer?.astro_id}`) }}
    >


      {/* Discount ribbon */}
      {/* <div className="absolute right-4 top-4 rounded-md border border-border/50 bg-background/70 px-2 py-1 text-[10px] font-semibold text-foreground/80">
        {discountLabel}
      </div> */}

      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-border">
            <img src={healer?.image_url || "/placeholder.svg"} sizes="80px" className="object-cover w-full h-full" />
          </div>


        </div>


        <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-sm text-background">{healer?.name}</div>
            <div className="mt-1 text-base font-semibold text-background">₹{healer?.price_per_minute}</div>
            <Stars className="mt-1" rating={healer?.rating} />
          </div>

          {console.log(healer)}
          <div
            className={cn(
              "shrink-0 rounded-full border border-border/60 bg-background/80 px-5 py-1",
              "text-sm font-medium text-foreground/90 hover:bg-background",
            )}
            aria-label={`Book `}
          >
            Chat
          </div>
        </div>
      </div>
    </article>
  )
}
function Stars({ rating = 0, className }: { rating?: number; className?: string }) {
  const stars = [0, 1, 2, 3, 4] // 5 stars
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {stars.map((i) => {
        let fill = "none"
        if (rating >= i + 1) {
          fill = "currentColor" // full star
        } else if (rating > i && rating < i + 1) {
          fill = "url(#half)" // half star, see note below
        }

        return (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={fill}
            stroke="currentColor"
            strokeWidth="1"
            className="text-amber-300"
            aria-hidden="true"
          >
            <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.786 1.401 8.168L12 18.896l-7.335 3.869 1.401-8.168L.132 9.211l8.2-1.193L12 .587z" />
          </svg>
        )
      })}
    </div>
  )
}
