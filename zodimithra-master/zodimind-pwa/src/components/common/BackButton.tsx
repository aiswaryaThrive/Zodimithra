// components/BackButton.tsx
import React from "react";
import arrow from "@/assets/common/arrow-left.png";

interface BackButtonProps {
  onClick?: () => void;
  size?: number; // default 60px
  top?: number;  // default 81px
  left?: number; // default 24px
}

const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  size = 60,
  top = 80,
  left = 24,
}) => {
  return (
    <div className="absolute" style={{ top: `${top}px`, left: `${left}px` }}>
      <div
        onClick={onClick}
        className="flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/40 rounded-full hover:bg-white/30 transition-all duration-300 shadow-md cursor-pointer"
        style={{ width: `${size}px`, height: `${size}px`, borderWidth: '0.4px' }}
      >
        <img src={arrow} alt="Back" />
      </div>
    </div>
  );
};

export default BackButton;
