import { useTranslation } from 'react-i18next';

interface VastuCategoryFilterProps {
    categories: any[];
    selectedCategory: string;
    onSelectCategory: (slug: string) => void;
}

export default function VastuCategoryFilter({ categories, selectedCategory, onSelectCategory }: VastuCategoryFilterProps) {
    const { t } = useTranslation();
    return (
        <div className="flex items-center gap-3 mt-4 overflow-x-auto no-scrollbar py-2">
            <button
                onClick={() => onSelectCategory('')}
                className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-heading font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === ''
                    ? 'bg-[#2A0B07] border-[#2A0B07] text-[#ECECEC]'
                    : 'bg-white border-[#E1D8D0] text-[#2A0B07]'
                    }`}
            >
                {t('vastu.filter.all')}
            </button>
            {categories?.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.slug)}
                    className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-heading font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === cat.slug
                        ? 'bg-[#2A0B07] border-[#2A0B07] text-[#ECECEC]'
                        : 'bg-white border-[#E1D8D0] text-[#2A0B07]'
                        }`}
                >
                    {t(`vastu.categories.${cat.slug.toLowerCase().replace(/\s+/g, '-')}`, { defaultValue: cat.name })}
                </button>
            ))}
        </div>
    );
}
