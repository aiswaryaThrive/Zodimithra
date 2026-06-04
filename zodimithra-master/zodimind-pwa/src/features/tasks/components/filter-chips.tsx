import { cn } from "@/lib/utils"

export type TaskFilter = "pending" | "all" | "completed"

type Props = {
  value: TaskFilter
  onChange: (val: TaskFilter) => void
}

const chips: { label: string; value: TaskFilter }[] = [
  { label: "Pending", value: "pending" },
  { label: "All Tasks", value: "all" },
  { label: "Completed", value: "completed" },
]

export default function FilterChips({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      {chips.map((c) => {
        const selected = c.value === value
        return (
          <div
            key={c.value}
            onClick={() => onChange(c.value)}
            className={cn(
              "px-4 h-9 rounded-full border transition-colors flex items-center justify-center",
              selected
                ? "bg-card text-foreground"
                : "bg-[#FFFFFF33] text-background border-border hover:bg-card",
            )}
            aria-pressed={selected}
          >
            <span className="text-sm">{c.label}</span>
          </div>
        )
      })}
    </div>
  )
}
