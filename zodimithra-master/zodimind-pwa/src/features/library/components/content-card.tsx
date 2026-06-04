import { Bookmark, Calendar, Clock, Star, User, StarHalf } from "lucide-react"
import { cn } from "@/lib/utils"
import { useSaveContentsMutation } from "@/store/contents/content-api"

export type ContentItem = {
  id: string
  type: "article" | "video"
  title: string
  description: string
  thumbnail?: string
  date?: string
  time?: string
  author?: string
  status?: "To watch" | "Watched" | string
  rating?: number
  saved?: boolean
}

export default function ContentCard({
  item,
  refetchSaved, 
}: {
  item: ContentItem;
  refetchSaved: () => void;
}) {
  const isVideo = item.type === "video"

  const [saveContent] = useSaveContentsMutation();

  const handleSave = async () => {
    try {
      const result = await saveContent(item.id).unwrap();
      refetchSaved();
    } catch (error) {
      console.error("Failed to toggle save:", error);
    }
  };

  

  return (
    <article className="relative overflow-hidden rounded-2xl bg-[#FFFFFF33] p-3 ring-1 ring-border backdrop-blur-md">
      

      {item?.is_saved && (
        <div className="absolute right-3 top-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full" onClick={(e) => {e.stopPropagation(); handleSave()}}>
            <Bookmark className="h-4 w-4 text-card fill-current" aria-hidden="true" />
          </span>
        </div>
      )}

      <div className="flex items-start gap-3">

      <div className=" w-[96px] h-[125px] overflow-hidden rounded-xl border border-border/20">

            <img
              src={item?.thumbnail_url}
              alt={`${item.title} thumbnail`}
              className="object-cover h-full w-full"
            />
          </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-background leading-tight">{item?.title}</h3>
         { <p className="mt-1 line-clamp-2 text-xs leading-4 text-background/90">
            {item?.description}
          </p>}

          {/* 🔹 Meta info (differs by type) */}
          {isVideo ? (
            <div className="mt-2 flex flex-col items-start gap-3 text-xs text-background">
              {item.date && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {item.date}
                </span>
              )}
              {item.time && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {item.time}
                </span>
              )}
              {item.user?.name && (
                <span className="inline-flex items-center gap-1 ">
                  <User className="h-3.5 w-3.5" aria-hidden="true" /> {item?.user?.name}
                </span>
              )}
            </div>
          ) : (
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              {item?.user?.name && (
                <span className="inline-flex items-center text-background gap-1 bg-[#FFFFFF33] px-3 rounded-full p-1">
                  <User className="h-3.5 w-3.5" aria-hidden="true" /> {item?.user?.name}
                </span>
              )}
            </div>
          )}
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
  const filled = i < Math.floor(value)
  const halfFilled = i === Math.floor(value) && value % 1 !== 0
  return filled ? (
    <Star key={i} className="h-4 w-4 text-amber-300 fill-amber-300" />
  ) : halfFilled ? (
    <StarHalf key={i} className="h-4 w-4 text-amber-300 fill-amber-300" />
  ) : (
    <Star key={i} className="h-4 w-4 text-muted-foreground" />
  )
})}
    </div>
  )
}

