import React from "react";

interface ChatMessageProps {
  message: string;
  time: string;
  isSender?: boolean;
  avatar?: string;
  sender?: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, time, isSender, avatar, sender }) => {
  return (
    <div
      className={`flex ${isSender ? "justify-end" : "justify-start"} my-[16px]`}
    >

      {/* Avatar only for RECEIVER */}
      {!isSender && (
        <img
          src={sender?.image_url || "https://i.pravatar.cc/150?img=12"}
          alt="avatar"
          className="w-8 h-8 rounded-[12px] mr-2  border border-white/10 "
        />
      )}

      <div className="flex flex-col max-w-[70%]">
        <div
          className={`px-4 py-2 rounded-[14px] font-albert leading-[18px] text-sm
            ${isSender
              ? "bg-yellow-400 text-black rounded-br-none"
              : "bg-white/15 text-white border border-white/10 rounded-bl-none"
            }
          `}
        >
          {message}
        </div>

        <span
          className={`font-albert text-white/40 text-[11px] mt-1
            ${isSender ? "self-end" : "self-start"}
          `}
        >
          {time}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
