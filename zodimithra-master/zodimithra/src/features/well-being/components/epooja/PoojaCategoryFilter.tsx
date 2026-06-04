import { useTranslation } from 'react-i18next';

interface PoojaCategoryFilterProps {
    categories: any[];
    selectedCategory: string;
    onSelectCategory: (slug: string) => void;
}

export default function PoojaCategoryFilter({ categories, selectedCategory, onSelectCategory }: PoojaCategoryFilterProps) {
    const { t } = useTranslation();

    return (
        <div className="flex items-center gap-3 mt-2 overflow-x-auto no-scrollbar py-2">
            <button
                onClick={() => onSelectCategory('')}
                className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-heading font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === ''
                    ? 'bg-[#1A0C05] border-[#1A0C05] text-white'
                    : 'bg-white border-text-foreground text-[#1A0C05]'
                    }`}
            >
                {t('epooja.filter.all')}
            </button>
            {categories?.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.slug)}
                    className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-heading font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === cat.slug
                        ? 'bg-[#1A0C05] border-[#1A0C05] text-white'
                        : 'bg-white border-text-foreground text-[#1A0C05]'
                        }`}
                >
                    {t(`epooja.categories.${cat.slug.toLowerCase().replace(/\s+/g, '-')}`, { defaultValue: cat.name })}
                </button>
            ))}
        </div>
    );
}