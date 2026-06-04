import React, { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUserBirthPlace } from "@/store/auth/slice/auth-slice";
import { useOutletContext } from "react-router-dom";

const PlaceInput: React.FC = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [locationError, setLocationError] = useState("");
  const debounceRef = useRef<any>(null);
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();

  useEffect(() => {
    setIsNextDisabled(query.trim().length === 0);
  }, [query, setIsNextDisabled]);

  const fetchSuggestions = async (searchQuery: string) => {
    if (!searchQuery || searchQuery.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&addressdetails=1&limit=5`
      );
      const results = await res.json();
      if (results.length === 0) {
        setLocationError("No matching location found. Please try a different location.");
      } else {
        setLocationError("");
      }
      setSuggestions(results);
    } catch (e) {
      console.error("Failed to fetch location suggestions", e);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(true);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(value), 500);
  };

  const handleSelect = (place: any) => {
    const displayName = place.display_name;
    setQuery(displayName);
    setSuggestions([]);
    setShowSuggestions(false);
    dispatch(setUserBirthPlace(displayName)); // ✅ Save in Redux
  };

  // ✅ Store typed value when user presses Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim() !== "") {
      dispatch(setUserBirthPlace(query.trim()));
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // ✅ Store typed value when user leaves the input
  const handleBlur = () => {
    // Small delay to allow clicking suggestions
    setTimeout(() => {
      if (query.trim() !== "") {
        dispatch(setUserBirthPlace(query.trim()));
      }
      setShowSuggestions(false);
    }, 200);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Place of Birth
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Place is important for determining your birth horoscope and life events influence
      </p>

      <div className="mt-10 w-full">
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            style={{ textTransform: "capitalize" }}
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Enter your Birth Location"
            autoComplete="off"
            className="w-full h-[60px] bg-white border border-[#9CA3AF]/30 rounded-lg pl-12 pr-5 text-md text-text-primary placeholder:text-[#9CA3AF] font-albert focus:outline-none focus:border-[#E1B135]"
          />

          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute top-[68px] left-0 w-full bg-white border border-[#EBEBEB] rounded-[12px] overflow-hidden shadow-lg z-20 max-h-[250px] overflow-y-auto">
              {suggestions.map((place, idx) => (
                <li
                  key={idx}
                  onClick={() => handleSelect(place)}
                  className="px-6 py-3 cursor-pointer text-text-primary hover:bg-[#FDFBF5] transition-colors text-sm border-b border-gray-50 last:border-0"
                >
                  {place.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {locationError && (
          <p className="mt-2 text-xs text-red-500">{locationError}</p>
        )}
      </div>
    </div>
  );
};

export default PlaceInput;
