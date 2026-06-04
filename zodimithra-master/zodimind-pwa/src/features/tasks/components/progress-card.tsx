type Props = {
    completed: number
    total: number
  }
  
  export default function ProgressCard({ completed, total }: Props) {
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  
    return (
      <div className="rounded-xl border border-border  p-3">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="h-3 w-full rounded-full bg-[#FFFFFF33] relative overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 rounded-full bg-background/80" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-background">
          {completed} of {total} Tasks Completed
        </p>
      </div>
    )
  }
  