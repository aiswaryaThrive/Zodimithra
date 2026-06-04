import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserDOB } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";
import type { RootState } from "@/store";

const DobInput: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const dob = useSelector((state: RootState) => state.auth.user?.date_of_birth || "");

  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const dayRef = useRef<HTMLInputElement>(null);
  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);

  // Initialise fields from stored dob (YYYY-MM-DD)
  useEffect(() => {
    if (dob) {
      const parts = dob.split("-");
      if (parts.length === 3) {
        setYear(parts[0]);
        setMonth(parts[1]);
        setDay(parts[2]);
      }
    }
  }, []);

  // Validate and dispatch whenever all three fields are complete
  useEffect(() => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    const valid =
      day.length === 2 &&
      month.length === 2 &&
      year.length === 4 &&
      d >= 1 && d <= 31 &&
      m >= 1 && m <= 12 &&
      y >= 1900 && y <= new Date().getFullYear();

    setIsNextDisabled(!valid);

    if (valid) {
      dispatch(setUserDOB(`${year}-${month}-${day}`));
    }
  }, [day, month, year, setIsNextDisabled]);

  const handleDay = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 2);
    setDay(val);
    if (val.length === 2) monthRef.current?.focus();
  };

  const handleMonth = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 2);
    setMonth(val);
    if (val.length === 2) yearRef.current?.focus();
  };

  const handleYear = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    setYear(val);
  };

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && day === "") monthRef.current?.focus();
  };

  const handleMonthKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && month === "") dayRef.current?.focus();
  };

  const handleYearKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && year === "") monthRef.current?.focus();
  };

  const inputClass =
    "min-w-0 h-[60px] bg-white border border-[#9CA3AF]/30 rounded-xl text-center text-md text-text-primary placeholder:text-[#9CA3AF]/60 font-albert focus:outline-none focus:border-[#E1B135] transition-colors";

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">Date of Birth</p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Let's understand you determining your birth sign and personality
      </p>

      <div className="mt-10 flex gap-3 w-full overflow-hidden">
        <input
          ref={dayRef}
          type="text"
          inputMode="numeric"
          placeholder="dd"
          value={day}
          onChange={handleDay}
          onKeyDown={handleDayKeyDown}
          className={`${inputClass} flex-1`}
        />
        <input
          ref={monthRef}
          type="text"
          inputMode="numeric"
          placeholder="mm"
          value={month}
          onChange={handleMonth}
          onKeyDown={handleMonthKeyDown}
          className={`${inputClass} flex-1`}
        />
        <input
          ref={yearRef}
          type="text"
          inputMode="numeric"
          placeholder="yyyy"
          value={year}
          onChange={handleYear}
          onKeyDown={handleYearKeyDown}
          className={`${inputClass} flex-[2] min-w-0`}
        />
      </div>
    </div>
  );
};

export default DobInput;
