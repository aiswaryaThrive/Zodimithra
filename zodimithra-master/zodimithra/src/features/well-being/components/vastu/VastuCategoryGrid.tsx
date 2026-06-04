import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';

interface VastuCategoryGridProps {
    categories: any[];
    selectedCategory: string;
    onSelectCategory: (slug: string) => void;
}

export default function VastuCategoryGrid({ categories, selectedCategory, onSelectCategory }: VastuCategoryGridProps) {
    const { t } = useTranslation();
    if (!categories || categories.length === 0) return null;

    const getIcon = (cat: any) => {
        const slug = cat.slug.toLowerCase();
        const iconMap: { [key: string]: string } = {
            'home': '🏠',
            'office': '🏢',
            'marriage': '💍',
            'garden': '🌿',
            'shop': '🏪',
            'consult': '📐'
        };
        return iconMap[slug] || '✨';
    };

    const displayCategories = categories.slice(0, 6);

    return (
        <div className="grid grid-cols-3 gap-2 mb-6">
            {displayCategories.map((cat) => (
                <div
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.slug)}
                    className={`bg-white rounded-[10px] p-3 flex flex-col items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer h-[84px] shadow-[0_2px_12px_rgba(107,66,38,0.1)] border border-transparent ${selectedCategory === cat.slug
                        ? 'border-[#2A0B07]'
                        : ''
                        }`}
                >
                    <div className="text-[22px] leading-tight">
                        {cat.image ? (
                            <img src={`${MEDIA_URL}/${cat.image}`} alt={cat.name} className="w-7 h-7 object-contain" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                        ) : (
                            <span>{getIcon(cat)}</span>
                        )}
                    </div>
                    <span className="text-[11px] font-heading font-semibold text-[#2A0B07] text-center leading-tight">
                        {t(`vastu.categories.${cat.slug.toLowerCase().replace(/\s+/g, '-')}`, { defaultValue: cat.name })}
                    </span>
                </div>
            ))}
        </div>
    );
}
