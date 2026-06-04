import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { setAstroPricing } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const AstroPricing = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [price, setPrice] = useState(user?.price_per_minute ?? "");

  useEffect(() => {
    // Always set session type to 'chat' since we only support chat sessions
    dispatch(setAstroPricing({ price_per_minute: price, session_type: "chat" }));
  }, [price, dispatch]);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        Set Your Chat Pricing
      </h2>
      <p className="text-white/60 text-sm -mt-4">
        Set your price per minute for chat sessions
      </p>
      <input
        type="number"
        placeholder="Enter price (₹ per minute)"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full rounded-xl p-4 bg-white/20 text-white placeholder-white/60"
        min="0"
        step="1"
      />
    </div>
  );
};

export default AstroPricing;
