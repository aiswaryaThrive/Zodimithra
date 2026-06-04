import React, { useEffect, useState } from "react";
import OTPField from "../../../components/OTPField";
import { useNavigate } from "react-router-dom";
import { useVerifyOtpMutation } from "@/store/auth/api/auth-api";
import { useDispatch } from "react-redux";

import { setUser } from "@/store/auth/slice/auth-slice";

const OtpView: React.FC = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(320);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = localStorage.getItem("authPhone");

    const otpCode = otp.join("");
    if (!otpCode || otpCode.length < 4) {
      alert("Please enter a valid OTP");
      return;
    }

    try {
      if (!phone) {
        alert("Phone number not found. Please go back and enter your number again.");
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
        }

      // Remove temporary authPhone
      localStorage.removeItem("authPhone");

      if (userWithToken.onboardingCompleted) {
          navigate("/home");
        } else {
          navigate("/onboarding/1");
        }

    } 
    catch (err) {
      console.error("OTP verification failed:", err);
      alert("OTP verification failed. Please try again.");
    }
  };

  return (
    <div
      className="relative flex flex-col items-center min-h-screen w-[100vw]  overflow-hidden"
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
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] text-center z-10">
        Verify OTP
      </h1>

      <p className="mt-[18px] text-white text-[18px] font-albert font-medium text-center z-10">
        Enter the 4-digit code sent to <br />
        <span className="font-bold">{localStorage.getItem("authPhone")}</span>
      </p>

      <form className="relative flex flex-col items-center w-full flex-1" onSubmit={handleSubmit}>
        <div className="flex-1 w-full flex flex-col items-center mt-[52px]">
          <OTPField otp={otp} setOtp={setOtp} />

          <p className="mt-8 text-center text-[16px] text-white font-albert font-normal z-10">
            Code expires in <span className="font-bold">{formatTime(timer)}</span>
          </p>
        </div>

        {/* Next Button at the bottom */}
        <div
          onClick={handleSubmit}
          className="w-[95vw] h-[72px] bg-white text-black font-semibold text-[20px] leading-[100%] tracking-[-0.4px] rounded-[18px] flex items-center justify-center font-albert cursor-pointer "
        >
          {isLoading ? "Sending..." : "Next"}
        </div>
      </form>


      <p className="text-white text-[16px] mb-20 text-center pt-3 z-10">
        OTP not received yet?{" "}
        <span
          onClick={() => navigate("/login")}
          className="text-white font-bold cursor-pointer"
        >
          Resend OTP
        </span>
      </p>
    </div>
  );
};

export default OtpView;
