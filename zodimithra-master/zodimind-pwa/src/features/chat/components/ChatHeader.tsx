import React from "react";
import {
  MoreHorizontal,
  PlayIcon,
  Timer,
  Wallet,
  Wallet2,
  Wallet2Icon,
} from "lucide-react";
import arrow from "@/assets/common/arrow-left.png";
import { useNavigate } from "react-router-dom";
interface ChatHeaderProps {
  name: string;
  status: string;
  timeLeft?: number;
  onBack?: () => void;
  isAIchat?: boolean;
}

const formatTime = (seconds: number) => {
  const sign = seconds < 0 ? "-" : "";
  const absSeconds = Math.abs(seconds);
  const m = Math.floor(absSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (absSeconds % 60).toString().padStart(2, "0");
  return `${sign}${m}:${s}`;
};

const ChatHeader: React.FC<ChatHeaderProps> = ({
  name,
  status,
  timeLeft,
  isAIchat,
}) => {
  const isNegative = timeLeft < 0;
  const navigate=useNavigate()

  return (
    <div className="flex items-center justify-between px-1 py-8">
      <div
        className="flex items-center"
      >
        <div className="flex  items-center justify-center bg-white/20  border border-white/40 rounded-full hover:bg-white/30 transition-all duration-300  cursor-pointer p-2"  onClick={(e) => {
          navigate(-1);
        }}>
          <img src={arrow} alt="Back" />
        </div>

        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="profile"
          className="w-10 h-10 rounded-full ml-10"
        />
        <div className="ml-2">
          <h3 className="text-white font-albert text-[18px] font-medium ">
            {name}
          </h3>
          <p className="text-gray-200 text-[14px]">{status}</p>
        </div>
      </div>

      {!isAIchat && (
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center bg-white/20  border border-white/40 rounded-full hover:bg-white/30 transition-all duration-300 cursor-pointer p-1" onClick={() => navigate("/wallet")}>
            <Wallet2Icon size={20} />
          </div>
          <div
            className={`flex items-center justify-center px-3 py-1 rounded-full font-mono text-sm font-medium transition-all duration-300 ${
              isNegative ? "bg-red-200 text-white" : "bg-green-400 text-white"
            }`}
          >
            {formatTime(timeLeft)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatHeader;
