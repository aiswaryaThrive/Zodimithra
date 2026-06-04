
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/store"; 
import user from "@/assets/onboarding/user.png";
import astrologer from "@/assets/onboarding/astrologer.png";
import { setUserRole } from "@/store/auth/slice/auth-slice";
import { useNavigate } from "react-router-dom";

const ChooseRole: React.FC = () => {
  const dispatch = useDispatch();
  const { userRole } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<string | null>(userRole || null);

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    dispatch(setUserRole(role));
  };

  const handleNext = () => {
    if (!selectedRole) return;
    console.log("Selected role:", selectedRole);
    navigate("/onboarding/2")
  };

  return (
    <div
      className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at top left, #6ca1a6 0%, #7f8c8d 25%, transparent 60%),
          radial-gradient(circle at 10% 30%, rgba(255,255,255,0.5) 0%, transparent 40%),
          radial-gradient(circle at 50% 140%, #ab331a 30%, transparent 50%),
          radial-gradient(circle at bottom left, rgba(255,255,255,0.2) 20%, transparent 90%),
          linear-gradient(to bottom, #da9d0b 90%)
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* Title */}
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] text-center z-10">
        Choose Role
      </h1>

      {/* Subtitle */}
      <p className="mt-[18px] text-white text-[18px] font-normal text-center z-10 font-albert">
        Choose your role from the options
        <br />
        and continue
      </p>

      {/* Images */}
      <div className="mt-[120px] flex flex-col items-center">
        <div className="flex items-center ">
          {/* User */}
          <div className="flex flex-col items-center gap-10">
          <div
            className={`w-[150px] h-[150px] flex items-center justify-center mx-4 cursor-pointer transition-all duration-300 rounded-[18px] ${
              selectedRole === "customer"
                ? "scale-110"
                : "hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            }`}
            onClick={() => handleRoleSelect("customer")}
          >
            <img
              src={user}
              alt="User"
              className="w-full object-cover rounded-[18px]"
            />
          </div>
          <span className="text-background font-semibold">User</span>
          </div>

          {/* Astrologer */}
          <div className="flex flex-col items-center gap-10">
          <div
            className={`w-[150px] h-[150px] flex items-center justify-center mx-4 cursor-pointer transition-all duration-300 rounded-[18px] ${
              selectedRole === "astrologer"
                ? "scale-110"
                : "hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            }`}
            onClick={() => handleRoleSelect("astrologer")}
          >
            <img
              src={astrologer}
              alt="Astrologer"
              className="w-full object-cover rounded-[18px]"
            />
          </div>
          <span className="text-background font-semibold">Astrologer</span>
          </div>
        </div>
      </div>


      <div
        onClick={handleNext}
        className={`mt-auto w-[85vw] h-[72px] font-semibold text-[20px] leading-[100%] tracking-[-0.4px] rounded-[18px] flex items-center justify-center font-albert z-10 mb-[6vh] transition-all duration-200 ${
          selectedRole
            ? "bg-white text-black cursor-pointer hover:bg-opacity-90"
            : "bg-white/40 text-gray-400 cursor-not-allowed"
        }`}
      >
        Next
      </div>
    </div>
  );
};

export default ChooseRole;
