import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setUserMaritalStatus } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const MaritalInput: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const reduxStatus = useSelector(
    (state: RootState) => state.auth.user?.marital_status || null
  );
  const [selectedStatus, setSelectedStatus] = React.useState<string | null>(reduxStatus);

  useEffect(() => {
    setIsNextDisabled(!selectedStatus);
  }, [selectedStatus, setIsNextDisabled]);

  const statuses = ["Married", "Unmarried", "Divorced", "Widowed", "Other"];

  const handleSelect = (status: string) => {
    setSelectedStatus(status);
    dispatch(setUserMaritalStatus(status));
  };

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Relationship Status
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Your current status will help make insights into your personal life
      </p>

      <div className="mt-10 w-full flex flex-col gap-4">
        {statuses.map((status) => {
          const isSelected = selectedStatus === status;
          return (
            <div className="px-1" key={status}>
              <div
                onClick={() => handleSelect(status)}
                className={`flex items-center justify-between w-full h-[60px] rounded-lg px-5 text-md font-albert transition-all cursor-pointer border
                ${isSelected
                    ? "border-[#E1B135] shadow-[0_0_0_1px_#E1B135] bg-[#FDF6E3] text-text-primary font-medium"
                    : "border-[#9CA3AF]/30 bg-white text-text-primary hover:border-[#D4A017]"
                  }`}
              >
                <span>{status}</span>
                {isSelected && <CheckCircle2 size={22} className="text-text-primary shrink-0" strokeWidth={1.5} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MaritalInput;
