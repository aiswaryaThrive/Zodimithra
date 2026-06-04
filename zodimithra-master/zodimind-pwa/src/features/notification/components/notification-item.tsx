
import { cn } from "@/lib/utils"

export type NotificationKind = "message" | "reminder" | "session" | "task"

export function NotificationsItem({
  title,
  preview,
  time,
  unread = false,
  avatar,
  className,
}: {
  title: string
  preview: string
  time: string
  unread?: boolean
  avatar: string
  className?: string
}) {
  return (
    <article className={cn("grid grid-cols-[48px_1fr_auto] items-start gap-4 py-4", className)} aria-live="polite">
      <img src={avatar || "/placeholder.svg"} alt="" className="h-12 w-12 rounded-full object-cover" />

      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold">{title}</h3>
        <p className="text-pretty text-xs leading-5 text-muted-foreground">{preview}</p>
      </div>

      <div className="flex min-w-16 flex-col items-end gap-2">
        <time className="text-xs text-muted-foreground">{time}</time>
        {unread ? (
          <span aria-label="unread" className="inline-block h-2.5 w-2.5 rounded-full bg-chart-5" />
        ) : (
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-muted" aria-hidden="true" />
        )}
      </div>
    </article>
  )
}
