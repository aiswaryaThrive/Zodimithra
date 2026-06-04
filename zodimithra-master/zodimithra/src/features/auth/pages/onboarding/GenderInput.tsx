import type { RootState } from "@/store";
import { setUserGender } from "@/store/auth/slice/auth-slice";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useOutletContext } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const GenderInput: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const reduxGender = useSelector((state: RootState) => state.auth.user?.gender || null);
  const [selectedGender, setSelectedGender] = React.useState<string | null>(reduxGender);

  useEffect(() => {
    setIsNextDisabled(!selectedGender);
  }, [selectedGender, setIsNextDisabled]);

  const genders = ["Male", "Female", "Other"];

  const handleSelect = (gender: string) => {
    setSelectedGender(gender);
    dispatch(setUserGender(gender));
  };

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Your Gender
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        It will meant the traditional of your horoscope and remedies better
      </p>

      <div className="mt-10 w-full flex flex-col gap-4">
        {genders.map((gender) => {
          let icon = null;
          if (gender === "Male") {
            icon = (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#5D4037]">
                <circle cx="10" cy="14" r="5" />
                <line x1="13.5" y1="10.5" x2="21" y2="3" />
                <polyline points="16 3 21 3 21 8" />
              </svg>
            );
          } else if (gender === "Female") {
            icon = (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#5D4037]">
                <circle cx="12" cy="10" r="5" />
                <line x1="12" y1="15" x2="12" y2="22" />
                <line x1="9" y1="19" x2="15" y2="19" />
              </svg>
            );
          } else {
            icon = (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#5D4037]">
                <circle cx="12" cy="12" r="4" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="9" y1="5" x2="15" y2="5" />
                <line x1="9" y1="20" x2="15" y2="20" />
                <line x1="12" y1="16" x2="12" y2="21" />
              </svg>
            );
          }

          const isSelected = selectedGender === gender;
          return (
            <div className="px-1" key={gender}>
              <div
                onClick={() => handleSelect(gender)}
                className={`flex items-center justify-between w-full px-5 h-[60px] rounded-lg text-md font-albert transition-all cursor-pointer border
                ${isSelected
                    ? "border-[#E1B135] shadow-[0_0_0_1px_#E1B135] bg-[#FDF6E3]"
                    : "border-[#9CA3AF]/30 bg-white text-text-primary hover:border-[#D4A017]"
                  }`}
              >
                <div className="flex items-center gap-3">
                  {icon}
                  <span className={isSelected ? "text-text-primary font-medium" : "text-text-primary"}>
                    {gender}
                  </span>
                </div>
                {isSelected && <CheckCircle2 size={22} className="text-text-primary shrink-0" strokeWidth={1.5} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GenderInput;
