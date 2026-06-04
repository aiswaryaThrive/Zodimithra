import React, { useEffect, useState } from "react";
import OTPField from "../../../components/OTPField";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useVerifyOtpMutation, useSendOtpMutation } from "@/store/auth/api/auth-api";
import { useLazyGetUserDetailsQuery } from "@/store/profile/api/profile-api";
import { useDispatch } from "react-redux";

import { setUser, setUserCurrentLocation } from "@/store/auth/slice/auth-slice";
import { GlobalLoader } from "@/components/common/GlobalLoader";
import { updateBrowserUserLocation } from "@/utils/location-utils";
import AuthStepIndicator from "@/features/auth/components/AuthStepIndicator";

const OtpView: React.FC = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(180);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [sendOtp, { isLoading: isResending }] = useSendOtpMutation();
  const [triggerGetUserDetails] = useLazyGetUserDetailsQuery();

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const handleResendOtp = async () => {
    if (isResending) return;
    const phone = localStorage.getItem("authPhone");
    if (!phone) {
      toast.error("Phone number not found. Please go back and enter your number again.");
      return;
    }

    try {
      await sendOtp({ phone }).unwrap();
      setTimer(180);
      setOtp(["", "", "", ""]);
      toast.success("OTP resent successfully!");
    } catch (err) {
      console.error("Failed to resend OTP:", err);
      toast.error("Failed to resend OTP. Please try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = localStorage.getItem("authPhone");

    const otpCode = otp.join("");
    if (!otpCode || otpCode.length < 4) {
      toast.error("Please enter a valid OTP");
      return;
    }

    try {
      if (!phone) {
        toast.error("Phone number not found. Please go back and enter your number again.");
        return;
      }
      const res = await verifyOtp({ phone, otp: otpCode }).unwrap();
      const userWithToken = { ...res.data, token: res.token, onboardingCompleted: res.data.onboarding_completed };
      if (userWithToken) {
        dispatch(setUser(userWithToken));
        localStorage.setItem("authToken", userWithToken.token);
        localStorage.setItem(
          "onboardingCompleted",
          userWithToken.onboardingCompleted ? "true" : "false"
        );

        // Fetch user full details immediately to populate Redux
        await triggerGetUserDetails().unwrap();

        // Notify native app of login
        const win = window as any;
        if (win.ReactNativeWebView) {
          win.ReactNativeWebView.postMessage(JSON.stringify({
            type: "on_login",
            token: userWithToken.token
          }));
        } else {
          // Browser (PWA) — fetch location natively via Geolocation API
          updateBrowserUserLocation(userWithToken.token).then((locationString) => {
            if (locationString) dispatch(setUserCurrentLocation(locationString));
          });
        }
      }

      // Remove temporary authPhone
      localStorage.removeItem("authPhone");

      if (userWithToken.onboardingCompleted) {
        navigate("/home");
      } else {
        navigate("/onboarding/language");
      }

    } catch (err) {
      console.error("OTP verification failed:", err);
      toast.error("OTP verification failed. Please try again.");
    }
  };

  // All 4 digits must be filled before enabling Next
  const isOtpComplete = otp.every((d) => d !== "");
  const isDisabled = isLoading || !isOtpComplete;

  return (
    <div className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden bg-gradient-to-b from-[#FFEFDE] to-[#EEF5FF] text-text-primary">
      {/* Top Bar — step 2 of 9 */}
      <div className="w-full flex items-center justify-between px-6 pt-[60px] pb-[20px]">
        <button
          onClick={() => navigate("/login")}
          className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="#4C342C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <AuthStepIndicator currentStep={2} />
      </div>

      {/* Floating White Card */}
      <div className="flex-1 w-full px-5 pb-[40px] flex flex-col">
        <div className="flex-1 w-full bg-[#fffbf6] rounded-[28px] shadow-sm p-6 flex flex-col relative overflow-hidden">
          {/* Content */}
          <div className="flex-1 w-full">
            <p className="text-2xl font-bold text-text-secondary mt-4">Enter OTP</p>
            <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
              Enter OTP that Shared to your Mobile Number
            </p>

            <div className="mt-8">
              <OTPField otp={otp} setOtp={setOtp} />
              <p className="mt-6 text-[14px] font-albert font-normal text-text-secondary">
                Expires in <span className="font-bold text-text-primary">{formatTime(timer)}s</span>
              </p>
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

            <p className="text-[14px] mt-4 text-center text-text-secondary">
              OTP not received yet?{" "}
              <span
                onClick={handleResendOtp}
                className="text-[#DFAC22] font-bold cursor-pointer"
              >
                Resend OTP
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpView;
