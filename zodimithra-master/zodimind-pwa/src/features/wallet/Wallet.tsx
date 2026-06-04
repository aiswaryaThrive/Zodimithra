import { useState } from "react"
import { AppBar } from "../common/components/app-bar"
import { ActivityList } from "./components/activity-list"
import { BalanceCard } from "./components/balance-card"
import { QuickAmounts } from "./components/quick-amounts"
import { useDepositToWalletMutation, useGetWalletBalanceQuery } from "@/store/wallet/wallet-api"
import { toast } from "react-toastify"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"



export default function WalletPage() {

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const { data: balanceData, refetch: refetchBalance } = useGetWalletBalanceQuery({});
  const [depositToWallet] = useDepositToWalletMutation();

  // Get user role from Redux store
  const user = useSelector((state: RootState) => state.auth.user);
  const isAstrologer = user?.role?.toLowerCase() === "astrologer";


  const depositMoney = async () => {
    if (selectedAmount) {
      try {
        await depositToWallet({ amount: selectedAmount }).unwrap();
        refetchBalance();
        toast.success("Amount added successfully!");
        setSelectedAmount(null);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="h-screen overflow-y-scroll pb-32">
      <AppBar title="Wallet" />
      <section className=" mt-4 space-y-6">
        <BalanceCard amount={balanceData?.balance ?? 0} label="Total Balance" selectedAmount={selectedAmount} onAmountChange={setSelectedAmount} />

        {/* Hide deposit features for astrologers */}
        {!isAstrologer && (
          <>
            <QuickAmounts amounts={[100, 150, 250]} selectedAmount={selectedAmount} onSelectAmount={setSelectedAmount} />
            <div
              className="w-full rounded-2xl bg-card text-card-foreground px-4 py-4 font-semibold shadow-sm focus:outline-none flex items-center justify-center cursor-pointer"
              aria-label="Add amount"
              onClick={() => depositMoney()}
            >
              Add amount
            </div>
            <ActivityList />
          </>
        )}
      </section>
    </div>

  )
}
