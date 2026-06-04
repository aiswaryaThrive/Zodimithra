import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { setAstroExperience } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const AstroExperienceInput = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [experience, setExperience] = useState(user?.experience ?? "");
  const [specialties, setSpecialties] = useState(user?.specialties ?? "");

  useEffect(() => {
    dispatch(setAstroExperience({ experience, specialties }));
  }, [experience, specialties, dispatch]);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">Your Experience</h2>
      <input
        type="number"
        placeholder="Years of experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        className="w-full h-[72px] rounded-[18px] px-6 bg-card-bg shadow-sm border border-border-light text-[20px] text-text-primary placeholder-text-secondary/60 focus:outline-none focus:border-accent-primary transition-all font-albert"
      />
      <textarea
        placeholder="Your specializations (Vedic, Tarot, Palmistry...)"
        value={specialties}
        onChange={(e) => setSpecialties(e.target.value)}
        className="w-full rounded-[18px] p-6 bg-card-bg shadow-sm border border-border-light text-[18px] text-text-primary placeholder-text-secondary/60 focus:outline-none focus:border-accent-primary transition-all font-albert"
        rows={5}
      />
    </div>
  );
};

export default AstroExperienceInput;
