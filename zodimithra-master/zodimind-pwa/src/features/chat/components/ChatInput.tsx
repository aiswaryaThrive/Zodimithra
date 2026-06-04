
import { Mic } from "lucide-react";
import React, { useState } from "react";
interface ChatInputProps {
  onSend: (message: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");

  };

  return (
    <div className="flex w-full items-center mb-14 border border-white/85 px-8 rounded-full backdrop-blur-sm min-h-[60px]">
      <div className="flex items-center justify-center w-[10%]">
        <Mic className="opacity-50" />
      </div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message"
        className="w-[80%] bg-transparent text-white placeholder-center placeholder-white/50 outline-none px-2 text-sm placeholder:text-center"
      />
      <div className="flex items-center justify-center w-[10%]">
        <svg onClick={handleSend} className="cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.51002 4.23013L18.07 8.51013C21.91 10.4301 21.91 13.5701 18.07 15.4901L9.51002 19.7701C3.75002 22.6501 1.40002 20.2901 4.28002 14.5401L5.15002 12.8101C5.37002 12.3701 5.37002 11.6401 5.15002 11.2001L4.28002 9.46013C1.40002 3.71013 3.76002 1.35013 9.51002 4.23013Z" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.43994 12H10.8399" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

export default ChatInput;
