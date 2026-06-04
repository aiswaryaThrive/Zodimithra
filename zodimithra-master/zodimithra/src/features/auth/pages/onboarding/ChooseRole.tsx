
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/store";
import user from "@/assets/onboarding/user.png";
import astrologer from "@/assets/onboarding/astrologer.png";
import { setUserRole } from "@/store/auth/slice/auth-slice";
import { useNavigate } from "react-router-dom";

const ChooseRole: React.FC = () => {
  const dispatch = useDispatch();
  // @ts-ignore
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
    if (selectedRole === "customer") {
      navigate("/onboarding/language");
    } else {
      navigate("/onboarding/2");
    }
  };

  return (
    <div className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden bg-bg-primary text-text-primary">
      {/* Title */}
      <h1 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] text-center z-10 text-text-primary">
        Choose Role
      </h1>

      {/* Subtitle */}
      {/* <p className="mt-[18px] text-[18px] font-normal text-center z-10 font-albert text-text-secondary">
        Choose your role from the options
        <br />
        and continue
      </p> */}

      {/* Images */}
      <div className="mt-[120px] flex flex-col items-center">
        <div className="flex items-center ">
          {/* User */}
          <div className="flex flex-col items-center gap-10">
            <div
              className={`w-[150px] h-[200px] flex items-center justify-center mx-4 cursor-pointer transition-all duration-300 rounded-[24px] border-2 bg-card-bg shadow-sm overflow-hidden ${selectedRole === "customer"
                ? "border-accent-primary scale-110 shadow-md"
                : "border-border-light hover:border-accent-light"
                }`}
              onClick={() => handleRoleSelect("customer")}
            >
              <img
                src={user}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
            <span className={`font-semibold ${selectedRole === "customer" ? 'text-accent-primary' : 'text-text-primary'}`}>User</span>
          </div>

          {/* <div className="flex flex-col items-center gap-10">
            <div
              className={`w-[150px] h-[200px] flex items-center justify-center mx-4 cursor-pointer transition-all duration-300 rounded-[24px] border-2 bg-card-bg shadow-sm overflow-hidden ${selectedRole === "astrologer"
                ? "border-accent-primary scale-110 shadow-md"
                : "border-border-light hover:border-accent-light"
                }`}
              onClick={() => handleRoleSelect("astrologer")}
            >
              <img
                src={astrologer}
                alt="Astrologer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className={`font-semibold ${selectedRole === "astrologer" ? 'text-accent-primary' : 'text-text-primary'}`}>Astrologer</span>
          </div> */}
        </div>
      </div>


      <div
        onClick={handleNext}
        className={`mt-auto w-[85vw] h-[72px] font-semibold text-[20px] leading-[100%] tracking-[-0.4px] rounded-[18px] flex items-center justify-center font-albert z-10 mb-[6vh] transition-all duration-200 ${selectedRole
          ? "bg-accent-primary text-white cursor-pointer hover:bg-opacity-90"
          : "bg-accent-light text-text-secondary cursor-not-allowed"
          }`}
      >
        Next
      </div>
    </div>
  );
};

export default ChooseRole;
