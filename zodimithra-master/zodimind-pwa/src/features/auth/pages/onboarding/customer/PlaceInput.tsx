import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { useDispatch } from "react-redux";
import { setUserBirthPlace } from "@/store/auth/slice/auth-slice";

const places = [
  "Kerala",
  "Kerla",
  "Keralam",
  "Keralapuram",
  "Keraladistrict",
  "Keralacity",
  "Keralanagar",
  "Keralakottai",
  "Keralapura",
];

const PlaceInput: React.FC = () => {
  const [query, setQuery] = useState("");
  const [filteredPlaces, setFilteredPlaces] = useState<string[]>([]);
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 1) {
      const results = places.filter((place) =>
        place.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredPlaces(results);
    } else {
      setFilteredPlaces([]);
    }
  };

  const handleSelect = (place: string) => {
    setQuery(place);
    setFilteredPlaces([]);
    dispatch(setUserBirthPlace(place)); // ✅ Save in Redux
  };

  // ✅ Store typed value when user presses Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim() !== "") {
      dispatch(setUserBirthPlace(query.trim()));
      setFilteredPlaces([]);
    }
  };

  // ✅ Store typed value when user leaves the input
  const handleBlur = () => {
    if (query.trim() !== "") {
      dispatch(setUserBirthPlace(query.trim()));
    }
  };

  return (
    <>
      <h1 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-4px] w-full text-left">
        Where were you born?
      </h1>

      <p className="text-white text-[18px] font-normal w-full font-albert text-left mt-[12px]">
        Choose your place of birth. This will be taken to your profile
      </p>

      <div className="mt-[24px] w-full relative">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder="Select location"
          className="w-full h-[72px] bg-white/20 backdrop-blur-md rounded-[18px] px-6 pr-12 text-white text-[20px] placeholder-white placeholder-opacity-60 font-albert focus:outline-none"
        />
        <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white opacity-80" />

        {filteredPlaces.length > 0 && (
          <ul className="absolute top-[76px] left-0 w-full bg-white/20 backdrop-blur-md rounded-[12px] overflow-hidden shadow-lg z-10">
            {filteredPlaces.map((place, idx) => (
              <li
                key={idx}
                onClick={() => handleSelect(place)}
                className="px-6 py-3 cursor-pointer text-white hover:bg-white/30"
              >
                {place}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default PlaceInput;
