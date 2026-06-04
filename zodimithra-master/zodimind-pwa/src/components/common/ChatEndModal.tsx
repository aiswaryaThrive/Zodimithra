import React from "react";

interface ChatEndModalProps {
  show: boolean;
  message?: string;
  onRecharge: () => void;
  onClose: () => void;
}

const ChatEndModal: React.FC<ChatEndModalProps> = ({
  show,
  message,
  onRecharge,
  onClose,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999]">
      <div className="bg-white/20 p-6 rounded-2xl w-[85%] max-w-[400px] text-center border border-white/20">
        <h2 className="text-white text-lg font-semibold mb-8 font-albert">Chat Ended</h2>

        <p className="text-sm text-gray-300 mb-6">
          {message ||
            "Your chat has ended or your wallet balance is insufficient. Recharge to continue chatting."}
        </p>

        <div className="flex justify-center gap-3">
          <div
            onClick={onRecharge}
            className="bg-gradient-to-r from-[#f79595] to-[#edc888] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Recharge
          </div>
          <div
            onClick={onClose}
            className="border border-white/40 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-all"
          >
            Close
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatEndModal;
