import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import guest from "@/assets/common/guest.jpg";
import { Wallet } from "lucide-react";
const AstroHeader: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  
  return (
    <div className="flex items-center justify-between w-full px-2 sm:px-5 md:px-8 py-3 md:py-5">
      <div
        className="flex items-center space-x-2 sm:space-x-5 cursor-pointer"
        onClick={() => navigate("/profile")}
      >
        <div 
          className="relative rounded-full flex items-center justify-center overflow-hidden" 
          style={{ 
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            width: "3.5rem",  
            height: "3.5rem", 
            minWidth: "3.5rem",
            minHeight: "3.5rem"
          }}
        >
          <img 
            src={user?.image_url || guest} 
            alt="User" 
            className="object-cover rounded-full w-[90%] h-[90%]" 
          />
        </div>

        {/* Greeting */}
        <div className="flex flex-col justify-center">
          <p className="text-white text-[22px] sm:text-[26px] md:text-[30px] font-semibold leading-snug font-albert">
            Hi&apos;{" "}
            {user?.name
              ? user.name.charAt(0).toUpperCase() + user.name.slice(1)
              : ""}
            !
          </p>
        </div>

       
      </div>
      <div
          className="flex items-center justify-center w-12 h-12 border-[0.2px] sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-white/10  border-white cursor-pointer"
          onClick={() => navigate("/wallet")}
        >
          <Wallet className="text-white w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8" />
        </div>
    </div>
  );
};

export default AstroHeader;