interface MultiFilterPillsProps {
  filters: string[];
  activeFilters: string[];
  onFilterToggle: (filter: string) => void;
}

export default function MultiFilterPills({ filters, activeFilters, onFilterToggle }: MultiFilterPillsProps) {
  return (
    <div className="pr-5">
      <div className="w-full overflow-x-auto no-scrollbar px-5 mb-5 mt-2">
        <div className="flex gap-2">
          {filters.map(filter => {
            const isActive = activeFilters.includes(filter);
            return (
              <div
                key={filter}
                onClick={() => onFilterToggle(filter)}
                className={`whitespace-nowrap px-4 h-[34px] rounded-full text-[12px] font-[400] font-inter border transition-all flex items-center justify-center cursor-pointer 
                ${isActive
                    ? 'bg-[#5D3E31] border-[#5D3E31] text-white font-[500]'
                    : 'bg-white border-[#D2C4B9] text-[#5D3E31]'}`}
              >
                {filter}
              </div>
            );
          })}
        </div>
      </div>
    </div>

  );
}
