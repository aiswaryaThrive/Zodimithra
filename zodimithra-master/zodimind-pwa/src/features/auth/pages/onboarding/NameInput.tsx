import type { RootState } from "@/store";
import { setUserName } from "@/store/auth/slice/auth-slice";
import React from "react";
import { useDispatch, useSelector } from "react-redux";


const NameInput: React.FC = () => {
  const dispatch = useDispatch();
  const name = useSelector((state: RootState) => state.auth.user?.name || "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setUserName(e.target.value));
  };

    const inputValue = name === "Guest" ? "" : name;

  return (
    <>
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        What should we call you?
      </h1>

      <p className="text-white text-[18px] font-normal w-full font-albert text-left">
        Enter your name. This will be taken as your username
      </p>

      <div className="mt-[18px] w-full">
        <input
          type="text"
          placeholder="Type your name"
          value={inputValue} 
          onChange={handleChange}
          className="w-full h-[72px] bg-white/20 backdrop-blur-md rounded-[18px] px-6 text-white text-[20px] placeholder-white placeholder-opacity-60 font-albert focus:outline-none"
        />
      </div>
    </>
  );
};

export default NameInput;
