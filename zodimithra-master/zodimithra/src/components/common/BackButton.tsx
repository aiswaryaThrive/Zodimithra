// components/BackButton.tsx
import React from "react";
import arrow from "@/assets/common/arrow-left.png";
import { ArrowLeftIcon } from "lucide-react";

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
        className="flex items-center  justify-center bg-card-bg border border-border-light rounded-full hover:bg-bg-primary transition-all duration-300 shadow-sm cursor-pointer"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        {/* <img src={arrow} alt="Back" /> */}
        <ArrowLeftIcon className="text-text-primary" />
      </div>
    </div>
  );
};

export default BackButton;
