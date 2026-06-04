import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setAstroBio } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const AstroBioInput = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [bio, setBioLocal] = useState(user?.bio ?? "");

  useEffect(() => {
    dispatch(setAstroBio(bio));
  }, [bio, dispatch]);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">Tell us about yourself</h2>
      <textarea
        value={bio}
        onChange={(e) => setBioLocal(e.target.value)}
        placeholder="Write a short bio about your astrology background..."
        className="w-full rounded-[18px] p-6 bg-card-bg shadow-sm border border-border-light text-[18px] text-text-primary placeholder-text-secondary/60 focus:outline-none focus:border-accent-primary transition-all font-albert"
        rows={6}
      />
    </div>
  );
};

export default AstroBioInput;
