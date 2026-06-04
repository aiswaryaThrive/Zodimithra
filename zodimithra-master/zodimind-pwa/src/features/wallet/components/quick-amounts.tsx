import { cn } from "@/lib/utils"

interface QuickAmountsProps {
  amounts: number[]
  selectedAmount?: number | null
  onSelectAmount?: (amount: number | null) => void
}

export function QuickAmounts({ amounts, selectedAmount, onSelectAmount }: QuickAmountsProps) {
  return (
    <div className="flex items-center justify-start gap-3">
      {amounts.map((amt) => {
        const active = selectedAmount === amt
        return (
          <div
            key={amt}
            onClick={() => onSelectAmount?.(active ? null : amt)}
            className={cn(
              "rounded-full px-7 py-2.5 text-sm border transition cursor-pointer",
              active
                ? "bg-primary text-primary-foreground ring-primary"
                : "bg-[#FFFFFF33] text-foreground ring-border hover:bg-muted",
            )}
            aria-pressed={active}
            aria-label={`Select ₹${amt}`}
          >
            {"₹"}
            {amt}
          </div>
        )
      })}
    </div>
  )
}
