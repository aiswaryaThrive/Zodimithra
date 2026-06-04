import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setUserCurrentLocation } from "@/store/auth/slice/auth-slice";
import countryList from 'country-list';
import { ChevronDown } from "lucide-react";

const LocationInput: React.FC = () => {
    const dispatch = useDispatch();
    const currentLocation = useSelector((state: RootState) => state.auth.user?.current_location || "");
    const countries = countryList.getNames();

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(setUserCurrentLocation(e.target.value));
    };

    return (
        <>
            <h1 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">
                Where are you located?
            </h1>

            <p className="text-[18px] font-normal w-full font-albert text-left mt-[12px] text-text-secondary">
                Select your current country/region.
            </p>

            <div className="mt-[24px] w-full relative">
                <select
                    value={currentLocation}
                    onChange={handleChange}
                    className="w-full h-[72px] bg-card-bg shadow-sm border border-border-light rounded-[18px] px-6 text-[20px] text-text-primary font-albert appearance-none focus:outline-none focus:border-accent-primary"
                >
                    <option value="" disabled className="text-text-secondary">Select Country</option>
                    {countries.map((c) => (
                        <option key={c} value={c} className="text-text-primary">{c}</option>
                    ))}
                </select>
                <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            </div>
        </>
    );
};

export default LocationInput;
