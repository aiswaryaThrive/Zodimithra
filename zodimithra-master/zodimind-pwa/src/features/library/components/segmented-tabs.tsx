import React, { useState } from "react"
import { cn } from "@/lib/utils"

type SegmentedTabsProps = {
  tabs: string[]
  defaultTab?: string
  className?: string
  onChange?: (tab: string) => void
}

export default function SegmentedTabs({
  tabs,
  defaultTab,
  className,
  onChange,
}: SegmentedTabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0])

  const handleClick = (tab: string) => {
    setActive(tab)
    onChange?.(tab)
  }

  return (
    <div
      className={cn(
        "inline-flex w-full rounded-2xl bg-muted/30 p-1 ",
        className
      )}
    >
      {tabs.map((tab) => (
        <div
          key={tab}
          onClick={() => handleClick(tab)}
          className={cn(
            "px-4 py-3 text-sm  w-1/2 font-medium rounded-2xl flex items-center justify-center transition-all ",
            active === tab
              ? "bg-[#FFFFFF33] text-background shadow-sm ring-1 ring-border"
              : "text-background hover:text-foreground"
          )}
        >
          {tab}
        </div>
      ))}
    </div>
  )
}
