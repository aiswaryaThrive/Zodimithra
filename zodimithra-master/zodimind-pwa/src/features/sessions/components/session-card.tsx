import type React from "react"
import { CalendarDays, Clock, UserRound, Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"

type Session = {
  id: string
  title: string
  date: string
  time: string
  mentor: string
  rating: number
  status?: "Live" | "Upcoming" | "Ended"
  cta: string
  description: string
  roomName: string
  password: string
  imageUrl: string
}

export function SessionCard({
  session,
  className,
}: {
  session: Session
  className?: string
}) {
  const { title, date, time, mentor, rating, status, cta, imageUrl } = session
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/session/${session.id}`)
  }

  return (
    <>
      <div
        className={cn(
          "w-full rounded-xl border border-border/70 bg-[#FFFFFF33] backdrop-blur-3xl",
          "shadow-sm",
          className
        )}
        role="article"
        aria-labelledby={`${session.id}-title`}
      >
        <div className="flex items-start gap-4 p-3 md:p-5">
          <div className="shrink-0">
            <div className="w-[96px] h-[184px] overflow-hidden rounded-xl shadow-[4px_4px_10px_rgba(0,0,0,0.3)]">
              <img
                src={imageUrl || "/placeholder.svg"}
                alt={`Preview of ${title}`}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3
                id={`${session.id}-title`}
                className="text-base font-semibold text-[#FFFFFFB2] text-pretty"
              >
                {title}
              </h3>

              <div className="flex flex-col">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < rating
                          ? "fill-(--color-chart-4) text-[#FFE39C]"
                          : "text-muted-foreground"
                      )}
                    />
                  ))}
                </div>
                <div className="mt-1 flex justify-end">
                  {status ? (
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
                        status === "Live"
                          ? "bg-[#AD2B11] text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      )}
                      aria-label={`Status: ${status}`}
                    >
                      {status}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-2 grid gap-2 text-sm text-[#FFFFFFB2]">
              <DetailRow
                icon={<CalendarDays className="h-4 w-4 text-[#FFFFFFB2]" />}
                label={date}
              />
              <DetailRow
                icon={<Clock className="h-4 w-4 text-[#FFFFFFB2]" />}
                label={time}
              />
              <DetailRow
                icon={<UserRound className="h-4 w-4 text-[#FFFFFFB2]" />}
                label={mentor}
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div
                onClick={handleClick}
                className={cn(
                  "rounded-[12px] bg-card text-foreground w-full font-medium text-[16px] font-albert",
                  "px-4 py-2 text-center cursor-pointer"
                )}
                aria-label={cta}
              >
                {cta}
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

function DetailRow({
  icon,
  label,
}: {
  icon: React.ReactNode
  label: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{icon}</span>
      <span className="truncate">{label}</span>
    </div>
  )
}
