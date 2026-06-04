import { useState } from "react"
import { CheckCircle2, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import left from "@/assets/common/category.svg"
import { useUpdateTaskStatusMutation } from "@/store/astrologers/astrologers-api"

export type TaskStatus = "pending" | "completed"

type Props = {
  task: {
    id: string
    title: string
    description: string
    due_date: string
    status: TaskStatus
  }
  onComplete?: () => void
}

const DESCRIPTION_LIMIT = 20

export default function TaskCard({ task, onComplete }: Props) {

  const [localStatus, setLocalStatus] = useState<TaskStatus>(task.status)
  const [expanded, setExpanded] = useState(false)

  const IconRight = localStatus === "completed" ? CheckCircle2 : Circle

  const words = task.description?.split(" ") || []
  const isLong = words.length > DESCRIPTION_LIMIT

  const truncatedText = isLong
    ? words.slice(0, DESCRIPTION_LIMIT).join(" ") + "..."
    : task.description

  const [updateTask] = useUpdateTaskStatusMutation()

  const formatDate = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};


  const handleComplete = () => {

    setLocalStatus("completed")
    updateTask({
      taskId: task.id,
      data: { status: "completed" }
    })

    if (onComplete) onComplete()
  }

  return (
    <article
      className={cn(
        "relative rounded-2xl border border-border bg-[#FFFFFF33] p-4 transition",
        localStatus === "completed" && "opacity-70 cursor-not-allowed"
      )}
      onClick={() => {
        if (localStatus === "pending") handleComplete()
      }}
      role="button"
      aria-pressed={localStatus === "completed"}
    >

      <div
        aria-hidden
        className="absolute -left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-border bg-background flex items-center justify-center p-1"
      >
        <img src={left} alt="" />
      </div>


      <div className="flex items-start gap-3">
        <div className="flex-1 pl-2">
          <div className="flex items-center justify-between">
            <h3
              className={cn(
                "font-semibold text-background leading-snug",
                localStatus === "completed" && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </h3>

            <p className="mt-1 text-xs text-muted flex justify-end">
              {task.due_date ? formatDate(task.due_date) : ""}
            </p>

          </div>


          <p
            className={cn(
              "mt-1 text-sm text-background leading-relaxed",
              localStatus === "completed" && "text-muted-foreground"
            )}
          >
            {expanded ? task.description : truncatedText}
          </p>

          {isLong && (
            <div
              className="text-xs text-primary mt-1 underline cursor-pointer"
              onClick={(e) => {
                e.stopPropagation()
                setExpanded(!expanded)
              }}
            >
              {expanded ? "Read less" : "Read more"}
            </div>
          )}
        </div>

        <div
          className="mt-1 shrink-0"
          aria-label={localStatus === "completed" ? "Completed" : "Pending"}
          role="img"
        >
          <IconRight
            className={cn(
              "transition",
              localStatus === "completed"
                ? "text-primary"
                : "text-muted-foreground"
            )}
            size={22}
          />
        </div>
      </div>
    </article>
  )
}
