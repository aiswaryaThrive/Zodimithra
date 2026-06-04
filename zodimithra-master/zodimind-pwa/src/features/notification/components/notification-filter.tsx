"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const FILTERS = ["All", "Reminder", "Sessions", "Tasks"] as const
export type FilterType = (typeof FILTERS)[number]

export default function NotificationsFilters({
  onChange,
}: {
  onChange?: (value: FilterType) => void
}) {
  const [value, setValue] = useState<FilterType>("All")

  function handleSelect(next: FilterType) {
    setValue(next)
    onChange?.(next)
    // Dispatch a custom event so sibling list can subscribe without prop-drilling if desired
    window.dispatchEvent(new CustomEvent("notifications:filter", { detail: next }))
  }

  return (
    <div role="tablist" aria-label="Filters" className="flex items-center gap-2">
      {FILTERS.map((f) => {
        const selected = f === value
        return (
          <motion.div
            key={f}
            role="tab"
            aria-selected={selected}
            onClick={() => handleSelect(f)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            animate={{
              scale: selected ? 1 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
            }}
            className={cn(
              "rounded-full border border-border px-4 py-2 text-sm transition-all cursor-pointer",
              selected ? "bg-card text-foreground shadow-md" : "bg-[#FFFFFF33] text-foreground hover:bg-secondary",
            )}
          >
            {f}
          </motion.div>
        )
      })}
    </div>
  )
}
