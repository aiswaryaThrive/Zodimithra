import React from "react";
import { Bell, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import guest from "@/assets/common/guest.jpg";
import { MEDIA_URL } from "@/config/api";
import { useNativeApp } from "@/hooks/useNativeApp";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const { showPayments } = useNativeApp();

  return (
    <div className="flex items-center justify-between w-full px-2 sm:px-5 md:px-8 py-3 md:py-5">
      {/* Left Section - Profile */}
      <div
        className="flex items-center space-x-2 sm:space-x-5 cursor-pointer"
        onClick={() => navigate("/profile")}
      >
        {/* Profile Image Container - Fixed to ensure perfect circle */}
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
            src={user?.image_url || (user?.image ? `${MEDIA_URL}/${user.image}` : guest)}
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

      {/* Right Section - Icons */}
      <div className="flex items-center space-x-3 sm:space-x-4 md:space-x-5">
        {/* Notification Icon */}
        <div
          className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-white/10  border-white border-[0.2px] cursor-pointer"
          onClick={() => navigate("/notifications")}
        >
          <Bell className="text-white w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8" />
          <span className="absolute top-2 right-2 w-3 h-3 bg-[#E2A300] rounded-full"></span>
        </div>

        {/* Wallet Icon */}
        {showPayments && (
          <div
            className="flex items-center justify-center w-12 h-12 border-[0.2px] sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-white/10  border-white cursor-pointer"
            onClick={() => navigate("/wallet")}
          >
            <Wallet className="text-white w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;