import { useTranslation } from 'react-i18next';

interface NumerologyCategoryFilterProps {
    categories: any[];
    selectedCategory: string;
    onSelectCategory: (slug: string) => void;
}

export default function NumerologyCategoryFilter({ categories, selectedCategory, onSelectCategory }: NumerologyCategoryFilterProps) {
    const { t } = useTranslation();
    return (
        <div className="flex overflow-x-auto gap-3 pb-2 mb-6" style={{ scrollbarWidth: "none" }}>
            <button
                onClick={() => onSelectCategory('')}
                style={selectedCategory === '' ? {} : { border: '1px solid #E1D8D0' }}
                className={`flex-shrink-0 px-5 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === ''
                    ? 'bg-[#683F27] text-white shadow-md border border-[#E1D8D0]'
                    : 'bg-white text-[#8B593C]'
                    }`}
            >
                {t('numerology.filter.all')}
            </button>
            {categories?.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.slug)}
                    style={selectedCategory === cat.slug ? {} : { border: '1px solid #E1D8D0' }}
                    className={`flex-shrink-0 px-5 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === cat.slug
                        ? 'bg-[#683F27] text-white shadow-md border border-[#E1D8D0]'
                        : 'bg-white text-[#8B593C]'
                        }`}
                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
}
