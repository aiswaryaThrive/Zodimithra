import React from 'react';

interface PaymentMethodItemProps {
    id: string;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    isSelected: boolean;
    onSelect: (id: string) => void;
}

export const PaymentMethodItem: React.FC<PaymentMethodItemProps> = ({ id, title, subtitle, icon, isSelected, onSelect }) => {
    return (
        <button
            onClick={() => onSelect(id)}
            style={{
                background: 'linear-gradient(90deg, #530534 0%, #D25200 100%)',
                boxShadow: isSelected
                    ? '0 0 0 3px #F3CA06, 0px 4px 12px -2px rgba(243, 202, 6, 0.45)'
                    : '0px 4px 12px 0px rgba(0, 0, 0, 0.15)',
            }}
            className="rounded-2xl p-3 flex items-center gap-4 active:scale-[0.99] transition-all text-left group w-full"
        >
            <div

                className="w-[80px] h-[54px] rounded-xl flex items-center justify-center bg-[#FFF0BA] text-[#2A0B07] shrink-0"
            >
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-[16px] font-semibold text-white leading-tight">{title}</span>
                <span className="text-[14px] font-[400] text-white mt-1">{subtitle}</span>
            </div>
        </button>
    );
};
