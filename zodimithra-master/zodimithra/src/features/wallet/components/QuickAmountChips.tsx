import React from 'react';

interface QuickAmountChipsProps {
    amounts: number[];
    selectedAmount: string;
    onSelect: (amount: string) => void;
}

export const QuickAmountChips: React.FC<QuickAmountChipsProps> = ({ amounts, selectedAmount, onSelect }) => {
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-8">
            {amounts.map((val) => (
                <button
                    key={val}
                    onClick={() => onSelect(val.toString())}
                    className={`px-4 py-3 rounded-[12px] border text-[14px] font-medium transition-all ${selectedAmount === val.toString()
                        ? 'bg-[#2D110D] text-white border-accent-primary shadow-sm'
                        : 'bg-[#FFEFA4] text-text-primary border-transparent active:bg-bg-secondary/80'
                        }`}
                >
                    ₹{val}
                </button>
            ))}
        </div>
    );
};
