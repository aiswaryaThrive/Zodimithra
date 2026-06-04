import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setUserMaritalStatus } from "@/store/auth/slice/auth-slice";

const MaritalInput: React.FC = () => {
  const dispatch = useDispatch();
  const selectedStatus = useSelector(
    (state: RootState) => state.auth.user?.marital_status || null
  );

  const statuses = ["Single", "Married", "Divorced", "Widowed"];

  const handleSelect = (status: string) => {
    dispatch(setUserMaritalStatus(status));
  };

  return (
    <>
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        Select your Marital Status
      </h1>

      <p className="mt-[28px] text-white text-[18px] font-normal w-full font-albert text-left">
        Please select one option from the following
      </p>

      <div className="mt-[58px] w-full flex flex-col gap-4">
        {statuses.map((status) => (
          <label
            key={status}
            onClick={() => handleSelect(status)}
            className={`flex items-center w-full h-[72px] rounded-[18px] px-6 text-[20px] font-albert border backdrop-blur-md transition-all cursor-pointer
              ${
                selectedStatus === status
                  ? "bg-white/50 text-black border-white"
                  : "bg-white/20 text-white border-white/30 hover:bg-white/90"
              }`}
          >
            <input
              type="radio"
              name="maritalStatus"
              value={status}
              checked={selectedStatus === status}
              readOnly
              className="hidden"
            />
            <div className="flex items-center justify-between w-full">
              <span>{status}</span>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center
                  ${selectedStatus === status ? "border-4 border-white" : "border border-white/60"}`}
              >
                {selectedStatus === status && (
                  <div className="w-3 h-3 rounded-full bg-[#AD2B11]"></div>
                )}
              </div>
            </div>
          </label>
        ))}
      </div>
    </>
  );
};

export default MaritalInput;
