import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export default function VlogCategoryFilter({ categories, activeCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="mt-2 px-4">
      <div className="flex gap-[7px] overflow-x-auto no-scrollbar pb-1">
        {categories.map((c) => {
          const isActive = activeCategory === c;
          return (
            <button
              key={c}
              onClick={() => onSelect(c)}
              className={`flex-shrink-0 px-[13.8px] py-[5.8px] rounded-full text-[12px] font-medium transition-all duration-200 font-poppins ${isActive
                ? 'bg-[#683F27] text-[#F8F5F1] border border-[#683F27]'
                : 'bg-white text-[#8B593C] border border-[#E1D8D0] hover:bg-[#F9F4EE]'
                }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}
