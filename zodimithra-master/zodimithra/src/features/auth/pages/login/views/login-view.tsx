import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./LoginView.css";
import { toast } from "react-toastify";

import { setCurrentPhone } from "@/store/auth/slice/auth-slice";
import { useSendOtpMutation } from "@/store/auth/api/auth-api";
import { GlobalLoader } from "@/components/common/GlobalLoader";
import AuthStepIndicator from "@/features/auth/components/AuthStepIndicator";

const LoginView: React.FC = () => {
  const [phone, setPhone] = useState("");

  const [sendOtp, { isLoading }] = useSendOtpMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e?: React.MouseEvent) => {
    e?.preventDefault();

    if (!phone) {
      toast.error("Please enter a mobile number");
      return;
    }

    const fullPhone = `+${phone}`;

    try {
      const res = await sendOtp({ phone: fullPhone }).unwrap();
      console.log("OTP sent:", res);
      dispatch(setCurrentPhone(fullPhone));
      localStorage.setItem("authPhone", fullPhone);
      navigate("/otp-verify");
    } catch (err) {
      console.error("Failed to send OTP:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  // Disabled until the user has typed beyond the country code (e.g. "91" = 2 chars)
  const isPhoneValid = phone.length > 2;
  const isDisabled = isLoading || !isPhoneValid;

  return (
    <div className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden bg-gradient-to-b from-[#FFEFDE] to-[#EEF5FF] text-text-primary">
      {/* Top Bar — step 1 of 9, no back button */}
      <div className="w-full flex items-center justify-between px-6 pt-[60px] pb-[20px]">
        <div className="w-10 h-10" />
        <AuthStepIndicator currentStep={1} />
      </div>

      {/* Floating White Card */}
      <div className="flex-1 w-full px-5 pb-[40px] flex flex-col">
        <div className="flex-1 w-full bg-[#fffbf6] rounded-[28px] shadow-sm p-6 flex flex-col relative">
          {/* Content */}
          <div className="flex-1 w-full">
            <p className="text-2xl font-bold text-text-secondary mt-4">Mobile Number</p>
            <p className="mt-2 text-sm font-light text-[#5D4037] leading-tight pr-4">
              Your personalized details should save using Mobile Number
            </p>

            <div className="mt-8 w-full">
              <PhoneInput
                country={"in"}
                value={phone}
                onChange={(value) => setPhone(value)}
                enableSearch={true}
                placeholder="Enter Mobile Number"
                containerClass="login-phone-input"
                inputProps={{ id: "phone", required: true, autoFocus: true }}
                searchClass="search"
                searchStyle={{ width: "95%", margin: "10px" }}
              />
            </div>
          </div>

          {/* Next Button inside Card */}
          <div className="pt-4 mt-auto">
            <button
              onClick={handleSubmit}
              disabled={isDisabled}
              className={`w-full h-[48px] font-semibold text-[18px] rounded-lg flex items-center justify-center transition-all duration-200 shadow-md
                ${isDisabled
                  ? "bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-[#F1CD67] to-[#DFAC22] text-[#4F3612] hover:opacity-90 active:scale-95"
                }`}
            >
              {isLoading ? <GlobalLoader fullScreen={false} /> : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
