import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setAstroPricing } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const AstroPricing = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [chatPrice, setChatPrice] = useState(user?.chat_price ?? user?.price_per_minute ?? "");
  const [callPrice, setCallPrice] = useState(user?.call_price ?? "");
  const [videoPrice, setVideoPrice] = useState(user?.video_price ?? "");

  useEffect(() => {
    dispatch(setAstroPricing({
      price_per_minute: chatPrice,
      session_type: "chat",
      chat_price: chatPrice,
      call_price: callPrice,
      video_price: videoPrice,
    }));
  }, [chatPrice, callPrice, videoPrice, dispatch]);

  const inputClass = "w-full h-[72px] rounded-[18px] px-6 bg-card-bg shadow-sm border border-border-light text-[20px] text-text-primary placeholder-text-secondary/60 focus:outline-none focus:border-accent-primary transition-all font-albert";

  return (
    <div className="flex flex-col gap-6">
      <h2 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">
        Set Your Pricing
      </h2>
      <p className="text-text-secondary text-[18px] font-normal font-albert -mt-4">
        Set your price per minute for each session type
      </p>

      {/* Chat Price */}
      <div className="flex flex-col gap-2">
        <label className="text-text-primary font-albert text-[18px] font-medium">💬 Chat Price (₹/min)</label>
        <input
          type="number"
          placeholder="e.g. 20"
          value={chatPrice}
          onChange={(e) => setChatPrice(e.target.value)}
          className={inputClass}
          min="0"
          step="1"
        />
      </div>

      {/* Call Price */}
      <div className="flex flex-col gap-2">
        <label className="text-text-primary font-albert text-[18px] font-medium">📞 Voice Call Price (₹/min)</label>
        <input
          type="number"
          placeholder="e.g. 30"
          value={callPrice}
          onChange={(e) => setCallPrice(e.target.value)}
          className={inputClass}
          min="0"
          step="1"
        />
      </div>

      {/* Video Price */}
      <div className="flex flex-col gap-2">
        <label className="text-text-primary font-albert text-[18px] font-medium">📹 Video Call Price (₹/min)</label>
        <input
          type="number"
          placeholder="e.g. 50"
          value={videoPrice}
          onChange={(e) => setVideoPrice(e.target.value)}
          className={inputClass}
          min="0"
          step="1"
        />
      </div>
    </div>
  );
};

export default AstroPricing;
