import { useTranslation } from 'react-i18next';

interface CategoryFiltersProps {
    categories: string[];
    selected: string;
    onSelect: (category: string) => void;
}

export default function CategoryFilters({ categories, selected, onSelect }: CategoryFiltersProps) {
    const { t } = useTranslation();
    return (
        <div className="px-5 ">
            <div className="flex gap-2 overflow-x-auto " style={{ scrollbarWidth: "none" }}>
                {categories.map((cat) => (
                    <div className="flex flex-col gap-4">
                        <div
                            key={cat}
                            onClick={() => onSelect(cat)}
                            className={`
                            py-1.5 px-4 whitespace-nowrap rounded-full text-xs font-medium border transition-all duration-200 text-center
                            ${selected === cat
                                    ? ' text-text-light bg-[#D25200]/80 border border-[#847062]/40'
                                    : 'bg-[#F2EAE2] text-[#847062]  border border-[#847062]/40 hover:bg-[#847062]/30'
                                }
                        `}
                        >
                            {cat === 'All' ? t('astrology.filters.all') : t(`specializations.${cat}`, cat)}
                        </div>
                        {
                            selected === cat
                                ? <div className="h-0.5 w-full bg-[#847062]/40"></div>
                                : <div className="h-0.5 w-full "></div>
                        }
                    </div>


                ))}
            </div>
        </div>
    );
}
