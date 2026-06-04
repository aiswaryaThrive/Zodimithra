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
      <h2 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">Tell us about yourself</h2>
      <textarea
        value={bio}
        onChange={(e) => setBioLocal(e.target.value)}
        placeholder="Write a short bio about your astrology background..."
        className="w-full rounded-xl p-4 bg-white/10 text-white placeholder-white/60"
        rows={5}
      />
    </div>
  );
};

export default AstroBioInput;
