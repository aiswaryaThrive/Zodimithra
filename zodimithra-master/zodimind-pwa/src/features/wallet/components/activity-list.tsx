import { cn } from "@/lib/utils"
import { useGetTransactionsQuery } from "@/store/wallet/wallet-api"
import type { Transactions } from "@/types/wallet/wallet"

export function ActivityList() {
  const { data } = useGetTransactionsQuery({})
  const transaction = data?.data

  return (
    <section className="rounded-2xl bg-[#FFFFFF33] p-4 max-h-[450px] sm:max-h-[600px] md:max-h-[700px] overflow-y-auto space-y-3">
      {transaction?.map((it: Transactions) => {
        const isCredit = it.amount > 0
        return (
          <article
            key={it.id}
            className="px-4 py-3 border-b border-background last:border-b-0 rounded-lg hover:bg-white/10 transition-all"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
              <div className="min-w-0">
                <h3 className="font-medium text-white text-base sm:text-lg">
                  {it?.meta?.description}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {new Intl.DateTimeFormat("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }).format(new Date(it.created_at))}
                </p>
              </div>
              <div
                className={cn("shrink-0 font-semibold text-white text-base sm:text-lg")}
                aria-label={isCredit ? "Credit" : "Debit"}
              >
                {isCredit ? "+" : "-"}₹{Math.abs(it.amount)}
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
