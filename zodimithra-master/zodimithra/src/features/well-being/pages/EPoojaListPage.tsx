import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetPoojaCategoriesQuery, useGetPoojasQuery } from '@/store/epooja/api/epooja-api';

import EPoojaHeader from '../components/epooja/EPoojaHeader';
import VIPBanner from '../components/epooja/VIPBanner';
import PoojaCategoryFilter from '../components/epooja/PoojaCategoryFilter';
import PoojaGrid from '../components/epooja/PoojaGrid';
import { useNativeApp } from '@/context/NativeAppContext';

export default function EPoojaListPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t } = useTranslation();
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const { data: categories } = useGetPoojaCategoriesQuery();
    const { data: poojasResponse, isLoading } = useGetPoojasQuery({
        category: selectedCategory || undefined,
        search: searchTerm || undefined
    });

    const poojas = poojasResponse?.data || [];

    const handleSearch = useCallback((val: string) => {
        setSearchTerm(val);
    }, []);

    return (
        <div className="min-h-screen bg-bg-primary pb-24" style={{ paddingTop: isNativeApp ? statusBarHeight + 70 : 100 }}>
            <EPoojaHeader search={searchTerm} onSearch={handleSearch} />

            <div className="px-2 mt-2">
                <VIPBanner />

                <PoojaCategoryFilter
                    categories={categories || []}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

                <div className="flex items-center gap-3 mb-2 px-1">
                    <span className="text-[16px] font-heading font-semibold text-text-foreground whitespace-nowrap">
                        {searchTerm ? t('epooja.list.searchResults') : t('epooja.list.available')}
                    </span>
                    <div className="h-[1px] flex-1 bg-text-foreground/40" />
                </div>

                <PoojaGrid poojas={poojas} isLoading={isLoading} />
            </div>
        </div>
    );
}