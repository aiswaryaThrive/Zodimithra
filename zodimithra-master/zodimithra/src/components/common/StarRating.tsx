import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

export function StarRating({
    rating,
    size = "sm",
}: {
    rating: number
    size?: "sm" | "md"
}) {
    const sizeClass = size === "md" ? "h-6 w-6" : "h-4 w-4"

    return (
        <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    className={cn(
                        sizeClass,
                        i < rating
                            ? "fill-(--color-chart-4) text-[#FFE39C]"
                            : "text-muted-foreground"
                    )}
                />
            ))}
        </div>
    )
}
