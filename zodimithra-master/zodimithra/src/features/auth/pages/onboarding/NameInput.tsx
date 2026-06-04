import type { RootState } from "@/store";
import { setUserName } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const NameInput: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const name = useSelector((state: RootState) => state.auth.user?.name || "");

  const inputValue = name === "Guest" ? "" : name;

  React.useEffect(() => {
    setIsNextDisabled(inputValue.trim().length < 3);
  }, [inputValue, setIsNextDisabled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setUserName(e.target.value));
  };

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Your Name
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Let's personalize your cosmic journey with your name
      </p>

      <div className="mt-10 w-full">
        <input
          type="text"
          style={{ textTransform: "capitalize" }}
          placeholder="Enter your full name"
          value={inputValue}
          onChange={handleChange}
          className="w-full h-[60px] bg-white border border-[#9CA3AF]/30  rounded-lg px-5 text-md text-text-primary placeholder:text-[#9CA3AF] font-albert focus:outline-none focus:border-[#E1B135]"
        />
      </div>
    </div>
  );
};

export default NameInput;
