import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPhone } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";
import type { RootState } from "@/store";

const MobileInput: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const phone = useSelector((state: RootState) => state.auth.user?.phone || state.auth.currentPhone || "");

  useEffect(() => {
    setIsNextDisabled(phone.trim().length < 10);
  }, [phone, setIsNextDisabled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setCurrentPhone(e.target.value));
  };

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Mobile Number
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Your personalized details should save using Mobile Number
      </p>

      <div className="mt-10 w-full">
        <input
          type="tel"
          placeholder="Enter Mobile Number"
          value={phone}
          onChange={handleChange}
          className="w-full h-[60px] bg-white border border-[#9CA3AF]/30  rounded-lg px-5 text-md text-text-primary placeholder:text-[#9CA3AF] font-albert focus:outline-none focus:border-[#E1B135]"
        />
      </div>
    </div>
  );
};

export default MobileInput;
