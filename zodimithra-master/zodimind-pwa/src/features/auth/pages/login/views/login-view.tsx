import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { setCurrentPhone } from "@/store/auth/slice/auth-slice";
import chakra from "../../../../../assets/common/chakra.png";
import { useSendOtpMutation } from "@/store/auth/api/auth-api";

const LoginView: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  const [sendOtp, { isLoading }] = useSendOtpMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e?: React.MouseEvent) => {
    e?.preventDefault();

    if (!phone) {
      alert("Please enter a mobile number");
      return;
    }

    const fullPhone = `${countryCode}${phone}`;

    try {
      const res = await sendOtp({ phone: fullPhone }).unwrap();
      console.log("OTP sent:", res);
      dispatch(setCurrentPhone(fullPhone));
      localStorage.setItem("authPhone", fullPhone);
      navigate("/otp-verify");
    } catch (err) {
      console.error("Failed to send OTP:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="relative flex flex-col w-[100vw] items-center min-h-screen overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at top left, #6ca1a6 0%, #7f8c8d 25%, transparent 60%),
          radial-gradient(circle at 10% 30%, rgba(255,255,255,0.5) 0%, transparent 40%),
          radial-gradient(circle at 50% 140%, #ab331a 30%, transparent 50%),
          radial-gradient(circle at bottom left, rgba(255,255,255,0.2) 20%, transparent 90%),
          linear-gradient(to bottom, #da9d0b 90%)
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover ",
      }}
    >
      {/* Chakra Overlay */}
      <img
        src={chakra}
        alt="Chakra Overlay"
        className="absolute top-0 left-1/2 w-full -translate-x-1/2 z-0"
      />

      {/* Title at Top */}
      <h1 className="absolute top-8 left-1/2 -translate-x-1/2 text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] text-center z-10">
        Sign Up
      </h1>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center mt-auto mb-8 ">
        {/* Label Above Input */}
        <label
          htmlFor="phone"
          className="text-white text-[18px] font-albert font-medium leading-[100%] tracking-[-0.4px] mb-2 self-start pl-[6vw]"
        >
          Enter Your Phone number
        </label>

        {/* Phone Input */}
        <div className="h-[72px] w-[88vw] flex items-center  bg-white/20 rounded-[18px] px-5 ">
          <select
            className="bg-transparent text-white pr-2 outline-none text-[18px] font-albert font-medium leading-[100%] tracking-[-0.4px] appearance-none"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
          >
            <option value="+91">+91</option>
            <option value="+1">+1</option>
            <option value="+44">+44</option>
            <option value="+61">+61</option>
          </select>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            className="flex-1 bg-transparent outline-none text-white text-[18px] font-albert font-medium leading-[100%] tracking-[-0.4px]"
            placeholder="Enter number"
            value={phone}
            onChange={(e) => {
              const onlyNumbers = e.target.value.replace(/\D/g, "")
              setPhone(onlyNumbers)
            }}
          />

        </div>

        {/* Gap 24px */}
        <div className="h-6" />

        {/* Next Button */}
        <div
          onClick={handleSubmit}
          className="w-[88vw] h-[72px] bg-white text-black font-semibold text-[20px] leading-[100%] tracking-[-0.4px] rounded-[18px] flex items-center font-albert justify-center cursor-pointer"
        >
          {isLoading ? "Sending..." : "Next"}
        </div>

        {/* Terms Info */}
        <p className="text-white text-xs text-center text-[16px] mt-6 px-4">
          By creating an account, you agree with our{" "}
          <a href="#" className="underline text-white">
            Terms of Service
          </a>{" "}
          &{" "}
          <a href="#" className="underline text-white">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginView;
