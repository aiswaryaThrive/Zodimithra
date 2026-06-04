interface FilterPillsProps {
  filters: string[];
  activeFilter: string;
  onFilterClick: (filter: string) => void;
}

export default function FilterPills({ filters, activeFilter, onFilterClick }: FilterPillsProps) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar px-5 mb-5">
      <div className="flex gap-2 ">
        {filters.map(filter => (
          <div
            key={filter}
            onClick={() => onFilterClick(filter)}
            className={`whitespace-nowrap w-[76px]  px-[42px] h-[34px] rounded-full text-[10px] font-[400] font-inter border  transition-all flex items-center justify-center
              ${activeFilter === filter
                ? 'bg-[#847062]/20 border-[#847062]/40 text-[#847062] font-[500]'
                : 'bg-transparent border-[#847062]/40 text-[#847062]'}`}
          >
            {filter}
          </div>
        ))}
      </div>
    </div>
  );
}
