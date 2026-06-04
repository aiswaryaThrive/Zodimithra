import { useTranslation } from 'react-i18next';

interface LoveBreakdownItemProps {
    label: string;
    labelKey?: string;
    percentage: number;
}

export default function LoveBreakdownItem({ label, labelKey, percentage }: LoveBreakdownItemProps) {
    const { t } = useTranslation();
    const displayLabel = labelKey ? t(labelKey) : label;

    return (
        <div className="bg-white rounded-[12px] p-2 shadow-sm border border-[#F1E9E0]/50">
            <div className="flex justify-between items-center mb-3">
                <span className="text-[12px] font-serif text-[#2A0B07]">{displayLabel}</span>
                <span className="text-[14px] font-[700] text-[#6B1C10]">{percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#F0E5D5] rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#6B1C10] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
