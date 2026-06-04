import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetVastuCategoriesQuery, useGetVastusQuery } from '@/store/vastu/api/vastu-api';

import VastuHeader from '../components/vastu/VastuHeader';
import VastuVIPBanner from '../components/vastu/VastuVIPBanner';
import VastuCategoryFilter from '../components/vastu/VastuCategoryFilter';
import VastuGrid from '../components/vastu/VastuGrid';
import VastuCategoryGrid from '../components/vastu/VastuCategoryGrid';
import { useNativeApp } from '@/context/NativeAppContext';

export default function VastuListPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t } = useTranslation();
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const { data: categories } = useGetVastuCategoriesQuery();
    const { data: vastusResponse, isLoading } = useGetVastusQuery({
        category: selectedCategory || undefined,
        search: searchTerm || undefined
    });

    const vastus = vastusResponse?.data || [];

    const handleSearch = useCallback((val: string) => {
        setSearchTerm(val);
    }, []);

    // Filter categories for display (6 shown in grid, others can be in filter)
    const displayCategories = categories || [];

    return (
        <div className="min-h-screen pb-24" style={{
            paddingTop: isNativeApp ? statusBarHeight + 65 : 100,
            background: 'linear-gradient(180deg, #FFEEDE 0%, #FFF3E0 50%, #DEEBFF 100%)'
        }}>
            <VastuHeader search={searchTerm} onSearch={handleSearch} />

            <div className="px-4 mt-2 mb-20 overflow-x-hidden">
                <VastuVIPBanner />

                {!searchTerm && (
                    <VastuCategoryGrid
                        categories={displayCategories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                )}

                <VastuCategoryFilter
                    categories={displayCategories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

                <div className="flex items-center gap-3 mb-6 px-1">
                    <span className="text-[16px] font-heading font-semibold text-[#2A0B07] whitespace-nowrap">
                        {searchTerm ? t('vastu.list.searchResults') : t('vastu.list.available')}
                    </span>
                    <div className="h-[1px] flex-1 bg-[#E1D8D0]" />
                </div>

                <VastuGrid vastus={vastus} isLoading={isLoading} />
            </div>
        </div>
    );
}
