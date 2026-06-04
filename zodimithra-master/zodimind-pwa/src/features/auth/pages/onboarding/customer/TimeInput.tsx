import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserBirthTime } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";
import arrowup from "../../../../../assets/onboarding/arrowup.png";
import arrowdown from "../../../../../assets/onboarding/arrowdown.png";
import semicolon from "../../../../../assets/onboarding/semicolon.png";

const TimeInput: React.FC = () => {
  const dispatch = useDispatch();
  const birthTime = useSelector((state: RootState) => state.auth.user?.birth_time || "");

  // Parse stored time if available, else fallback
  const [time, setTime] = useState({
    hours: "05",
    minutes: "25",
    period: "AM",
  });

  // useEffect(() => {
  //   if (birthTime) {
  //     const [hm, period] = birthTime.split(" "); 
  //     const [h, m] = hm.split(":");
  //     setTime({ hours: h, minutes: m, period });
  //   }
  // }, [birthTime]);

  useEffect(() => {
  // If there's a stored birthTime, parse it
  if (birthTime) {
    const [hm, period] = birthTime.split(" "); // "05:25 AM"
    const [h, m] = hm.split(":");
    const initialTime = { hours: h, minutes: m, period };
    setTime(initialTime);

    // Dispatch to Redux so it's already saved
    const formatted = `${initialTime.hours}:${initialTime.minutes} ${initialTime.period}`;
    dispatch(setUserBirthTime(formatted));
  } else {
    // No birthTime stored, dispatch default time
    const formatted = `${time.hours}:${time.minutes} ${time.period}`;
    dispatch(setUserBirthTime(formatted));
  }
}, [birthTime]);


  const handleTimeChange = (field: string, value: string) => {
    const updatedTime = { ...time, [field]: value };
    setTime(updatedTime);

    // Format string as "HH:MM AM/PM"
    const formatted = `${updatedTime.hours}:${updatedTime.minutes} ${updatedTime.period}`;
    dispatch(setUserBirthTime(formatted));
  };

  // Generate time options
  const hours = Array.from({ length: 12 }, (_, i) =>
    (i + 1).toString().padStart(2, "0")
  );
  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  return (
    <>
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        What time you were born?
      </h1>

      <p className="mt-[28px] text-white text-[18px] font-normal w-full font-albert text-left">
        Select your time of birth. This will be taken to your profile
      </p>

      {/* Time Input Container */}
      <div className="mt-8 w-full">
        <div className="flex items-center gap-3 justify-center">
          {/* Hours Box */}
          <div className="relative w-[80px] h-[120px]">
            <select
              value={time.hours}
              onChange={(e) => handleTimeChange("hours", e.target.value)}
              className="w-full h-[120px] rounded-[18px] px-2 pt-8 pb-8 
                         text-[32px] font-albert font-semibold 
                         bg-white/20 text-white 
                         backdrop-blur-md  
                         transition-all appearance-none text-center cursor-pointer"
            >
              {hours.map((hour) => (
                <option key={hour} value={hour} className="bg-gray-800 text-center">
                  {hour}
                </option>
              ))}
            </select>

            {/* Up Arrow */}
            <img
              src={arrowup}
              alt="Arrow Up"
              className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />

            {/* Down Arrow */}
            <img
              src={arrowdown}
              alt="Arrow Down"
              className="absolute bottom-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />
          </div>

          {/* Colon Separator as Image */}
          <img src={semicolon} alt=":" className="h-5" />

          {/* Minutes Box */}
          <div className="relative w-[80px] h-[120px]">
            <select
              value={time.minutes}
              onChange={(e) => handleTimeChange("minutes", e.target.value)}
              className="w-full h-[120px] rounded-[18px]  px-2 pt-8 pb-8 
                         text-[32px] font-albert font-semibold 
                         bg-white/20 text-white 
                         backdrop-blur-md  
                         transition-all appearance-none text-center cursor-pointer"
            >
              {minutes.map((minute) => (
                <option key={minute} value={minute} className="bg-gray-800 text-center">
                  {minute}
                </option>
              ))}
            </select>

            {/* Up Arrow */}
            <img
              src={arrowup}
              alt="Arrow Up"
              className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />

            {/* Down Arrow */}
            <img
              src={arrowdown}
              alt="Arrow Down"
              className="absolute bottom-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />
          </div>

          {/* Colon Separator as Image */}
          <img src={semicolon} alt=":" className="h-5" />

          {/* AM/PM Box */}
          <div className="relative w-[80px] h-[120px]">
            <select
              value={time.period}
              onChange={(e) => handleTimeChange("period", e.target.value)}
              className="w-full h-[120px] rounded-[18px]  px-2 pt-8 pb-8 
                         text-[32px] font-albert font-semibold 
                         bg-white/20 text-white 
                         backdrop-blur-md  
                         transition-all appearance-none text-center cursor-pointer"
            >
              <option value="AM" className="bg-gray-800 text-center">
                AM
              </option>
              <option value="PM" className="bg-gray-800 text-center">
                PM
              </option>
            </select>

            {/* Up Arrow */}
            <img
              src={arrowup}
              alt="Arrow Up"
              className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />

            {/* Down Arrow */}
            <img
              src={arrowdown}
              alt="Arrow Down"
              className="absolute bottom-3 left-1/2 -translate-x-1/2 w-4 h-3 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default TimeInput;
