import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { setUserBirthTime } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";

const TimeInput: React.FC = () => {
  const dispatch = useDispatch();
  const { onNext, setIsNextDisabled } = useOutletContext<{ onNext: () => Promise<void>; setIsNextDisabled: (v: boolean) => void }>();


  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [period, setPeriod] = useState("");
  const [hourError, setHourError] = useState("");

  const hoursRef = useRef<HTMLInputElement>(null);
  const minutesRef = useRef<HTMLInputElement>(null);
  const periodRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dispatch(setUserBirthTime(""));
    setIsNextDisabled(true);
  }, []);

  useEffect(() => {
    const h = parseInt(hours, 10);
    const m = parseInt(minutes, 10);
    const p = period.toUpperCase();

    const valid =
      hours.length === 2 &&
      minutes.length === 2 &&
      (p === "AM" || p === "PM") &&
      h >= 1 && h <= 12 &&
      m >= 0 && m <= 59;

    setIsNextDisabled(!valid);

    if (valid) {
      const h = parseInt(hours, 10);
      const hour24 = p === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
      dispatch(setUserBirthTime(`${String(hour24).padStart(2, '0')}:${minutes}`));
    }
  }, [hours, minutes, period]);

  const handleHours = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 2);
    setHours(val);
    if (val.length === 2) {
      const h = parseInt(val, 10);
      setHourError(h > 12 ? "Use 12-hour format (01–12)" : "");
      if (h <= 12) minutesRef.current?.focus();
    } else {
      setHourError("");
    }
  };

  const handleMinutes = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 2);
    setMinutes(val);
    if (val.length === 2) periodRef.current?.focus();
  };

  const handlePeriod = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^aAmMpP]/g, "").slice(0, 2);
    setPeriod(val);
  };

  const handlePeriodKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && period === "") minutesRef.current?.focus();
  };

  const handleMinutesKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && minutes === "") hoursRef.current?.focus();
  };

  const inputClass =
    "min-w-0 flex-1 h-[60px] bg-white border border-[#9CA3AF]/30 rounded-xl text-center text-md text-text-primary placeholder:text-[#9CA3AF]/60 font-albert focus:outline-none focus:border-[#E1B135] transition-colors";

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex justify-between items-start mt-4">
        <p className="text-2xl font-bold text-text-secondary">Time of Birth</p>
        <button
          onClick={() => {
            dispatch(setUserBirthTime(""));
            onNext();
          }}
          className="text-sm font-light text-text-secondary mt-1"
        >
          Skip &gt;
        </button>
      </div>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Time is important for determining your birth horoscope and life events influence
      </p>

      {hourError && (
        <p className="mt-3 text-red-500 text-[13px]">{hourError}</p>
      )}
      <div className="mt-4 flex items-center gap-3 w-full overflow-hidden">
        <input
          ref={hoursRef}
          type="text"
          inputMode="numeric"
          placeholder="HH"
          value={hours}
          onChange={handleHours}
          className={inputClass}
        />
        <span className="font-bold text-text-secondary text-[20px] shrink-0">:</span>
        <input
          ref={minutesRef}
          type="text"
          inputMode="numeric"
          placeholder="MM"
          value={minutes}
          onChange={handleMinutes}
          onKeyDown={handleMinutesKeyDown}
          className={inputClass}
        />
        <input
          style={{ textTransform: "capitalize" }}
          ref={periodRef}
          type="text"
          placeholder="Am"
          value={period}
          onChange={handlePeriod}
          onKeyDown={handlePeriodKeyDown}
          className={inputClass}
        />
      </div>

      <div className="mt-6 w-full border border-[#F0D070] rounded-[16px] p-4 bg-[#FDFBF5] text-center shadow-sm">
        <h3 className="font-albert text-[#4B342A] font-semibold text-[15px]">Don't know your exact time?</h3>
        <p className="text-[12px] text-[#A49A96] mt-1 font-albert">You can skip this and add it later for more accurate readings.</p>
      </div>
    </div>
  );
};

export default TimeInput;
