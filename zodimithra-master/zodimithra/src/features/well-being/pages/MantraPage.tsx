import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetMantrasQuery, useGetMantraCategoriesQuery } from '@/store/well-being/api/mantra-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from "@/assets/well-being/wellbeing-bg.png"
import MultiFilterPills from '../components/MultiFilterPills';
import type { Mantra } from '@/types/well-being/mantra-types';
import MantraCard from '../components/MantraCard';
import { useNativeApp } from '@/context/NativeAppContext';

export default function MantraPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { isNativeApp } = useNativeApp();
    const [activeCategories, setActiveCategories] = useState<string[]>([t('wellBeing.mantrasPage.all')]);

    // Fetch categories for pills
    const { data: categories = [] } = useGetMantraCategoriesQuery();

    // Derive selected category IDs from active category names
    const selectedCategoryIds = useMemo(() => {
        if (activeCategories.includes(t('wellBeing.mantrasPage.all'))) return undefined;
        return categories
            .filter(c => activeCategories.includes(c.name))
            .map(c => c.id);
    }, [activeCategories, categories, t]);

    // Fetch mantras based on selected categories
    const { data: response, isLoading } = useGetMantrasQuery(
        selectedCategoryIds?.length
            ? {
                category_ids: selectedCategoryIds
            }
            : undefined
    );

    const allMantras: Mantra[] = response?.data ?? [];

    // Build filter labels from category names, prefixing with 'All'
    const filterLabels = useMemo(() => [t('wellBeing.mantrasPage.all'), ...categories.map(c => c.name)], [categories, t]);

    const handleFilterToggle = (filter: string) => {
        if (filter === t('wellBeing.mantrasPage.all')) {
            setActiveCategories([t('wellBeing.mantrasPage.all')]);
            return;
        }

        setActiveCategories(prev => {
            // Toggle the clicked filter, and remove 'All'
            let next = prev.includes(filter)
                ? prev.filter(f => f !== filter)
                : [...prev.filter(f => f !== t('wellBeing.mantrasPage.all')), filter];

            // Revert back to 'All' if nothing is selected
            if (next.length === 0) {
                next = [t('wellBeing.mantrasPage.all')];
            }
            return next;
        });
    };

    const popularMantras = useMemo(() => allMantras.filter(m => m.is_popular), [allMantras]);
    const regularMantras = useMemo(() => allMantras.filter(m => !m.is_popular), [allMantras]);

    if (isLoading && allMantras.length === 0) {
        return <GlobalLoader />;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF9]">
            <AppBar
                title={t('wellBeing.mantrasPage.title')}
                subtitle={t('wellBeing.mantrasPage.subtitle')}
                image={WellbeingBg}
                showBackButton
            />

            <div className={`flex flex-col pb-20 ${isNativeApp ? 'pt-[110px]' : 'pt-[100px]'}`}>
                {filterLabels.length > 0 && (
                    <div className="mb-4">
                        <MultiFilterPills
                            filters={filterLabels}
                            activeFilters={activeCategories}
                            onFilterToggle={handleFilterToggle}
                        />
                    </div>
                )}

                <div className="px-2 flex flex-col gap-1">
                    {/* Regular Mantras */}
                    {regularMantras.length === 0 && popularMantras.length === 0 && (
                        <div className="text-center py-10 text-text-secondary">
                            {t('wellBeing.mantrasPage.noMantrasFound')}{activeCategories.length ? t('wellBeing.mantrasPage.forSelection') : ''}.
                        </div>
                    )}

                    {regularMantras.map(mantra => (
                        <MantraCard key={mantra.id} item={mantra} />
                    ))}

                    {/* Most Popular Section */}
                    {allMantras.length > 0 && popularMantras.length > 0 && (
                        <>
                            <div className="flex items-center my-6 gap-3">
                                <span className="text-[14px] font-bold text-[#5D3E31] whitespace-nowrap">
                                    {t('wellBeing.mantrasPage.mostPopular')}
                                </span>
                                <div className="h-[1px] flex-1 bg-[#F0E6DD]" />
                            </div>

                            {popularMantras.map(mantra => (
                                <MantraCard key={mantra.id} item={mantra} />
                            ))}
                        </>
                    )}

                    {popularMantras.length === 0 && allMantras.length > 0 && (
                        <div className="text-center py-6 text-text-secondary text-sm">
                            {t('wellBeing.mantrasPage.noPopularMantras')}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

