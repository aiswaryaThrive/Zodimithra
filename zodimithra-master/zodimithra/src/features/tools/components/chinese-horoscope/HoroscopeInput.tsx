import { useState } from 'react';

interface HoroscopeInputProps {
    onCheck: (year: number) => void;
}

export default function HoroscopeInput({ onCheck }: HoroscopeInputProps) {
    const [year, setYear] = useState('');

    const handleCheck = () => {
        const y = parseInt(year, 10);
        if (y && !isNaN(y)) {
            onCheck(y);
        }
    };

    return (
        <div className="bg-gradient-to-r from-[#FCF9F7] to-[#f6f0e9] rounded-[24px] px-5 py-4 mb-4 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex items-center justify-between">
            <div className="flex items-center gap-2 flex-1">
                <span className="text-[13px] text-[#5C4B3E]">Enter Your Birth Year:</span>
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-[80px] bg-transparent border-b border-[#8C7A6B]/50 px-1 text-[15px] text-text-primary focus:outline-none focus:border-accent-primary text-center"
                    placeholder="YYYY"
                />
            </div>

            <button
                onClick={handleCheck}
                className="bg-[#D3A278] hover:bg-[#c49267] text-white px-6 py-2 rounded-full font-semibold text-[13px] transition-colors shadow-sm"
            >
                Check
            </button>
        </div>
    );
}
