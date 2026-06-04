import { useState } from "react";
import { createPortal } from "react-dom";
import type { Astrologer } from "@/types/home/astrologer";
import { Button } from "@/components/ui/button";

interface ChatRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  astrologer: Astrologer;
  onConfirm: () => void;
}

export function ChatRequestModal({ isOpen, onClose, astrologer, onConfirm }: ChatRequestModalProps) {
  const [isRequesting, setIsRequesting] = useState(false);


  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsRequesting(true);
    await onConfirm();
    setIsRequesting(false);
    onClose();
  };


  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose} // click outside closes modal
      style={{ pointerEvents: "auto" }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border/70 bg-[#FFFFFF33] p-6 backdrop-blur-sm mx-4"
        onClick={(e) => {
          e.stopPropagation(); // prevent click from going to card
          e.preventDefault();
        }}
      >
        <div className="text-center">
          <h2 className="text-xl font-semibold text-background">Chat Request</h2>

          <div className="mt-4 flex items-center justify-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border/60">
              <img
                src={astrologer.user?.image_url || "user.png"}
                alt={astrologer.user?.name}
                className="object-cover w-full h-full"
              />
            </div>

            <div className="text-left">
              <h3 className="text-lg font-semibold text-background">{astrologer.user?.name}</h3>
              <p className="text-sm text-background">₹{astrologer.price_per_minute}/min</p>
            </div>
          </div>

          <p className="mt-4 text-background">
            Would you like to request a chat session with {astrologer.user?.name}?
            Cost: ₹{astrologer.price_per_minute}/min.
          </p>

          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isRequesting}
              className="flex-1 rounded-2xl px-4 py-3 "
              style={{
                backgroundColor: "#AD2B11",
                color: "white",

              }}
            >
              Cancel
            </Button>


            <Button
              onClick={handleConfirm}
              style={{
                backgroundColor: "#f8f8f8ff",
                color: "black",
              }}
              className="flex-1 rounded-2xl px-4 py-3 "
              disabled={isRequesting}
            >
              {isRequesting ? "Requesting..." : "Request Chat"}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
