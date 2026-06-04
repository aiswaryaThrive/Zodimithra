// import React from "react";
// import { Search } from "lucide-react";

// const SearchBar: React.FC = () => {
//   return (
//     <div
//       className="flex  items-center mt-10 w-auto h-[60px] px-6 rounded-full border border-white/40 backdrop-blur-md "
//       style={{
//         background:
//           "linear-gradient(90deg, rgba(110,169,175,0.6), rgba(125,125,125,0.4))",
//       }}
//     >
//       <input
//         type="text"
//         placeholder="Search"
//         className=" flex-1 bg-transparent text-white placeholder-white/70 text-2xl outline-none font-albert"
//       />
//       <Search className="text-white/60 w-8 h-8" />
//     </div>
//   );
// };

// export default SearchBar;

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Fuse from "fuse.js";
import { globalPages, type GlobalSearchItem } from "@/data/globalSearchData";

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Configure Fuse.js
  const fuse = useMemo(
    () =>
      new Fuse<GlobalSearchItem>(globalPages, {
        keys: ["name", "keywords"],
        threshold: 0.3,
      }),
    []
  );

  const results = query ? fuse.search(query) : [];

  const handleSelect = (route: string) => {
    navigate(route);
    setQuery("");
  };

  return (
    <div className="relative">
      <div
        className="flex items-center mt-10 w-auto h-[60px] px-6 rounded-full border border-white/40 backdrop-blur-md "
        style={{
          background:
            "linear-gradient(90deg, rgba(110,169,175,0.6), rgba(125,125,125,0.4))",
        }}
      >
        <input
          type="text"
          placeholder="Search"
          className="flex-1 bg-transparent text-white placeholder-white/70 text-2xl outline-none font-albert"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Search className="text-white/60 w-8 h-8" />
      </div>

      {/* Search results dropdown */}
      {query && results.length > 0 && (
        <div className="absolute mt-2 left-0 right-0 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg p-2 z-20 max-h-64 overflow-auto">
          {results.map(({ item }) => (
            <div
              key={item.route}
              onClick={() => handleSelect(item.route)}
              className="flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg cursor-pointer transition"
            >
              <span className="text-xl">{item.icon}</span>

              <div>
                <p className="font-semibold text-black/40">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Optional: No results message */}
      {query && results.length === 0 && (
        <div className="absolute mt-2 left-0 right-0 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg p-3 z-20 text-gray-800 text-center ">
          No results found
        </div>
      )}
    </div>
  );
};

export default SearchBar;
