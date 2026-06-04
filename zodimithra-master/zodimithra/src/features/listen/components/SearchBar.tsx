import { Search } from 'lucide-react';

interface SearchBarProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Search here..." }: SearchBarProps) {
  return (
    <div className="px-5 mb-4 ">
      <div className="w-full bg-[#FCFAF8] shadow-lg rounded-[24px] h-[45px] flex items-center px-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]  border border-[#EBE3DC]">
        <Search size={28} className="text-[#8C6A56] mr-3" />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 bg-transparent border-none outline-none text-[12px] text-primary placeholder:text-[#BCAAA0]"
        />
      </div>
    </div>
  );
}
