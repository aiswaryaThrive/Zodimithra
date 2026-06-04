import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import HealingHero from '../components/healing/HealingHero';
import HealingFilters from '../components/healing/HealingFilters';
import HealerCard from '../components/healing/HealerCard';
import { useGetHealingServicesQuery, useGetHealersQuery } from '@/store/well-being/api/well-being-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from "@/assets/well-being/wellbeing-bg.png"

export default function HealingPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debounce search query
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchQuery]);

    // Fetch master services list
    const { data: services = [], isLoading: isLoadingServices } = useGetHealingServicesQuery();

    // Fetch healers based on current filter & debounced search
    const { data: healers = [], isLoading } = useGetHealersQuery({
        service_id: selectedServiceId ?? undefined,
        search: debouncedSearch || undefined
    });


    return (
        <div className="flex flex-col min-h-screen bg-[#FDFBF9] pb-10">
            {/* Header */}
            {!isSearching ? (
                <AppBar
                    title={t('wellBeing.healingPage.title')}
                    subtitle={t('wellBeing.healingPage.subtitle')}
                    image={WellbeingBg}
                    showBackButton
                    rightChildren={
                        <button
                            onClick={() => setIsSearching(true)}
                            className="p-2 rounded-full bg-white/10 text-[#EBB863] hover:bg-white/20 transition-all active:scale-95"
                        >
                            <Search size={22} />
                        </button>
                    }
                />
            ) : (
                <header className="px-2 pt-4 pb-2 flex items-center justify-between fixed bg-white top-0 z-50 w-full border-b border-zinc-100" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                    <div className="flex-1 px-4 flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                            <input
                                autoFocus
                                type="text"
                                placeholder={t('wellBeing.healingPage.searchPlaceholder')}
                                className="w-full bg-zinc-100/70 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-[#683F27] outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => {
                                setIsSearching(false);
                                setSearchQuery('');
                            }}
                            className="text-sm font-semibold text-[#683F27]"
                        >
                            {t('wellBeing.healingPage.cancel')}
                        </button>
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className={`flex-1 animate-fade-in-up ${isNativeApp ? 'pt-[110px]' : 'pt-[100px]'}`}>
                {!isSearching && <HealingHero />}

                {/* Filters */}
                <HealingFilters
                    services={services}
                    activeId={selectedServiceId}
                    onFilterChange={setSelectedServiceId}
                />

                {/* List Section */}
                <div className={`px-2.5 ${isSearching ? 'mt-2' : 'mt-6'}`}>
                    <div className="flex items-center gap-3 mb-6 px-4">
                        <span className="text-[16px] font-heading font-semibold text-text-primary whitespace-nowrap">
                            {isSearching ? t('wellBeing.healingPage.searchResults', { count: healers.length }) : t('wellBeing.healingPage.mostPopular')}
                        </span>
                        <div className="h-[1px] flex-1 bg-text-foreground/50" />
                    </div>

                    {isLoading || isLoadingServices ? (
                        <div className="flex flex-col gap-6 mt-6 py-20">
                            <GlobalLoader fullScreen={false} />
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2.5">
                            {healers.length > 0 ? (
                                healers.map((healer) => (
                                    <HealerCard key={healer.id} healer={healer} />
                                ))
                            ) : (
                                <div className="text-center py-24 text-[#9CA3AF] animate-in zoom-in duration-300">
                                    <p className="font-light text-sm">{t('wellBeing.healingPage.noResults')}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
