export function BalanceCard({
  label = "Total Balance",
  amount,
  selectedAmount,
  onAmountChange,
}: {
  amount: number;
  label?: string;
  selectedAmount?: number | null;
  onAmountChange?: (amount: number | null) => void;
}) {
  return (
    <div className="rounded-3xl ring-1 ring-inset ring-border">
      <div className="rounded-2xl bg-card text-card-foreground p-5 shadow-sm ">
        <div className="text-4xl font-extrabold tracking-tight">
          {"₹"}{amount}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{label}</p>
      </div>
      <div className="relative">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-muted-foreground">
          ₹
        </span>
        <input
          type="number"
          className="h-[90px] w-full focus:outline-none p-5 pl-10 text-2xl placeholder:text-muted-foreground"
          placeholder="100"
          value={selectedAmount ?? ""}
          onChange={(e) =>
            onAmountChange?.(e.target.value ? Number(e.target.value) : null)
          }
        />
      </div>
    </div>
  );
}
