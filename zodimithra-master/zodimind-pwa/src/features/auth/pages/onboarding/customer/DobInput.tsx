import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserDOB } from "@/store/auth/slice/auth-slice";
import calender from "../../../../../assets/onboarding/calender.png";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { RootState } from "@/store";

const DobInput: React.FC = () => {
  const dispatch = useDispatch();
  const dob = useSelector((state: RootState) => state.auth.user?.date_of_birth || "");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    dob ? new Date(dob) : undefined
  );

  // Format date as YYYY-MM-DD for Redux (no timezone issues)
  const formatForStore = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Format date as dd/mm/yyyy for UI
  const formatForUI = (date: Date) => {
    return date.toLocaleDateString("en-GB"); // dd/mm/yyyy
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    setSelectedDate(date);
    dispatch(setUserDOB(formatForStore(date))); // Store in Redux as YYYY-MM-DD
    setCalendarOpen(false);
  };

  return (
    <>
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        When were you born?
      </h1>

      <p className="mt-[28px] text-white text-[18px] font-normal w-full font-albert text-left">
        Select your date of birth. This will be taken to your profile
      </p>

      {/* Date Input Field */}
      <div className="mt-8 w-full relative">
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
          <PopoverTrigger asChild>
            <div className="relative">
              <input
                type="text"
                placeholder="dd/mm/yyyy"
                value={selectedDate ? formatForUI(selectedDate) : ""}
                readOnly
                className="w-full h-[72px] rounded-[18px] px-6 text-[20px] font-albert border border-white/30 bg-white/20 text-white placeholder-white/60 backdrop-blur-md focus:outline-none focus:border-white transition-all cursor-pointer"
                onClick={() => setCalendarOpen(true)}
              />
              {/* Calendar Icon */}
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                <img src={calender} alt="calendar" className="w-6 h-6" />
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              className="rounded-md border shadow-sm"
              captionLayout="dropdown"
            />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
};

export default DobInput;
