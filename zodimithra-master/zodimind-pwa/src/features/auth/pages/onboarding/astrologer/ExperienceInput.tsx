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
      <h2 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">Your Experience</h2>
      <input
        type="number"
        placeholder="Years of experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        className="w-full rounded-xl p-4 bg-white/10 text-white placeholder-white/60"
      />
      <textarea
        placeholder="Your specializations (Vedic, Tarot, Palmistry...)"
        value={specialties}
        onChange={(e) => setSpecialties(e.target.value)}
        className="w-full rounded-xl p-4 bg-white/10 text-white placeholder-white/60"
        rows={4}
      />
    </div>
  );
};

export default AstroExperienceInput;
