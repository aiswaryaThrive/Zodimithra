import React from "react";
import AiChatIcon from "../../../assets/chat/aichat.png";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AIchatCard: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div
      className="relative flex mt-10 items-center justify-between w-full rounded-[24px] px-8 py-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(90deg, rgba(210,226,245,0.4) 0%, rgba(255,223,173,0.5) 100%)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Fading border: top + left + curved corner */}
      <div className="absolute inset-0 pointer-events-none rounded-[24px]">
        {/* top line */}
        <div
          className="absolute top-0 left-[24px] h-[1px]"
          style={{
            width: "calc(100% - 24px)",
            background:
              "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
          }}
        />
        {/* left line */}
        <div
          className="absolute top-[24px] left-0 w-[1px]"
          style={{
            height: "calc(100% - 24px)",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0))",
          }}
        />
        {/* top-left curved corner */}
        <div
          className="absolute top-0 left-0 w-[48px] h-[48px] rounded-tl-[24px]"
          style={{
            borderTop: "1px solid white",
            borderLeft: "1px solid white",
            borderTopLeftRadius: "24px",
            maskComposite: "intersect",
            WebkitMaskComposite: "destination-in",
          }}
        />
      </div>

      {/* Left side image */}
      <div className="flex-shrink-0">
        <img
          src={AiChatIcon}
          alt="AI Chat Icon"
          className="w-[102px] h-[102px] object-contain"
        />
      </div>

      {/* Right side content */}
      <div className="flex flex-col items-start justify-center text-white ml-4">
        <h2 className="text-[20px] font-semibold mb-2 font-albert">
          Ask Zodimithra Ai
        </h2>
        <p
          className="text-[14px] text-white/90 leading-relaxed w-auto mb-4 font-albert text-justify"
          style={{
            letterSpacing: "0px",
            lineHeight: "14px",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore.
        </p>

        {/* Button */}
        <div
          onClick={() => navigate("/ai-chat")}
          className="bg-white/20 text-white font-albert font-medium text-[14px]
             flex items-center gap-2 whitespace-nowrap"
          style={{
            borderRadius: "32px",
            border: "1px solid rgba(255, 255, 255, 1)",
            padding: "8px 14px",
            lineHeight: "normal",
          }}
        >
          <span>Ask Now!</span>
          <ArrowRight className="w-5 h-5" />
        </div>

      </div>
    </div>
  );
};

export default AIchatCard;
