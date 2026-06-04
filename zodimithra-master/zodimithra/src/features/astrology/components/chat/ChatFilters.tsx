import { useTranslation } from 'react-i18next';

interface CategoryFiltersProps {
    selected: string;
    onSelect: (category: string) => void;
}
export default function ChatFilters({ selected, onSelect }: CategoryFiltersProps) {
    const { t } = useTranslation();
    const filters = [
        { key: 'All', label: t('astrology.chatList.filters.all') },
        { key: 'Medic', label: t('astrology.chatList.filters.medic') },
        { key: 'Tarot', label: t('specializations.Tarot') },
        { key: 'Numerology', label: t('specializations.Numerology') },
        { key: 'Vastu', label: t('specializations.Vastu') },
    ];

    return (
        <div className="flex gap-[6px] px-[13px] overflow-x-auto no-scrollbar">
            {filters.map((filter) => (
                <div
                    key={filter.key}
                    onClick={() => onSelect(filter.key)}
                    className={`
                            flex items-center justify-center shrink-0 h-[29.25px] px-[29.25px] rounded-[15px] text-[9px] font-['Poppins'] font-normal border transition-all duration-200 cursor-pointer
                            ${selected === filter.key
                            ? 'bg-[#C9731D] text-white border-[#C9731D]'
                            : 'bg-white text-[#2A0B07] border-[0.75px] border-[#D1A45C]/40 hover:bg-[#D1A45C]/10'
                        }
                        `}
                >
                    {filter.label}
                </div>
            ))}
        </div>


    );
}
