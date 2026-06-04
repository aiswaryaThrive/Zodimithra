import { cn } from "@/lib/utils"
import { useId } from "react"

export type FilterKey = "all" | "free" | "premium" | "recent"

const OPTIONS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "free", label: "Free" },
  { key: "premium", label: "Premium" },
  { key: "recent", label: "Recent" },
]

export function FilterChips({
  value,
  onChange,
}: {
  value: FilterKey
  onChange: (next: FilterKey) => void
}) {
  const groupId = useId()
  return (
    <div role="tablist" aria-labelledby={groupId} className="flex overflow-x-scroll gap-2" style={{scrollbarWidth: "none"}}>
      <span id={groupId} className="sr-only">
        Filter content by category
      </span>
      {OPTIONS.map((opt) => {
        const selected = value === opt.key
        return (
          <div
            key={opt.key}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.key)}
            className={cn(
              "px-8 py-2 rounded-full border text-sm transition",
              selected
                ? "bg-card text-foreground border-transparent"
                : "bg-[#FFFFFF33] text-background border-border hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {opt.label}
          </div>
        )
      })}
    </div>
  )
}
