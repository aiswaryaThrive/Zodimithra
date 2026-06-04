// wellness/components/payment-modal.tsx
import type { WellnessItem } from "./wellness-card"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (amount: number) => void
  item: WellnessItem | null
}

export function PaymentModal({ isOpen, onClose, onConfirm, item }: PaymentModalProps) {
  if (!isOpen || !item) return null

  const handleConfirm = () => {
    if (item?.price) {
      onConfirm(item.price)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999]">
      <div className="bg-white/20 p-6 rounded-2xl w-[85%] max-w-[400px] text-center border border-white/20">
        <h2 className="text-white text-lg font-semibold mb-3 font-albert">
          Confirm Payment
        </h2>

        <p className="text-sm text-gray-300 mb-6">
          To unlock <span className="font-semibold text-white">{item.title}</span>,
          ₹{item.price} will be deducted from your wallet.
        </p>

        <div className="flex justify-center gap-3">
          <div
            onClick={handleConfirm}
            className="bg-gradient-to-r from-[#f79595] to-[#edc888] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Pay ₹{item.price}
          </div>
          <div
            onClick={onClose}
            className="border border-white/40 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-all"
          >
            Cancel
          </div>
        </div>
      </div>
    </div>
  )
}
