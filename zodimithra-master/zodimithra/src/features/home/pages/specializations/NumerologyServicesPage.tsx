import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetNumerologiesQuery } from '@/store/numerology/api/numerology-api';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import NumerologyBanner from '@/features/home/components/numerology/NumerologyBanner';
import NumerologyStats from '@/features/home/components/numerology/NumerologyStats';
import NumerologyGrid from '@/features/home/components/numerology/NumerologyGrid';
import { useNativeApp } from '@/context/NativeAppContext';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from "@/assets/well-being/wellbeing-bg.png"

export default function NumerologyServicesPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [localQuery, setLocalQuery] = useState('');
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debounce search query
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(localQuery);
        }, 300);
        return () => clearTimeout(handler);
    }, [localQuery]);

    const { data: servicesResponse, isLoading } = useGetNumerologiesQuery({
        search: debouncedSearch || undefined,
    });

    const services = servicesResponse?.data ?? servicesResponse ?? [];

    const handleSearch = useCallback((val: string) => {
        setSearchTerm(val);
    }, []);

    return (
        <div className="min-h-screen bg-bg-primary pb-10">
            {/* Header */}
            {!isSearching ? (
                <AppBar
                    title={t('numerology.header')}
                    subtitle={t('numerology.subtitle')}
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
                <header className="px-2 pt-4 pb-2 flex items-center justify-between fixed top-0 z-50 bg-white w-full border-b border-zinc-100" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                    <div className="flex-1 px-4 flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                            <input
                                autoFocus
                                type="text"
                                placeholder={t('numerology.search.placeholder')}
                                className="w-full bg-zinc-100/70 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-[#683F27] outline-none shadow-sm"
                                value={localQuery}
                                onChange={(e) => {
                                    setLocalQuery(e.target.value);
                                }}
                            />
                            {localQuery && (
                                <button
                                    onClick={() => { setLocalQuery(''); }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => {
                                setIsSearching(false);
                                setLocalQuery('');
                            }}
                            className="text-sm font-semibold text-[#683F27]"
                        >
                            {t('numerology.search.cancel')}
                        </button>
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className={`flex-1 animate-fade-in-up ${isNativeApp ? 'pt-[60px]' : 'pt-[50px]'}`}>
                {!isSearching && (
                    <div className="px-4 mt-6">
                        <NumerologyBanner />
                        <NumerologyStats />
                    </div>
                )}

                <div className={`px-5 ${isSearching ? 'mt-2' : 'mt-4'}`}>
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-[12.7px] font-bold text-[#956D50] leading-[19px] whitespace-nowrap">
                            {isSearching ? t('numerology.search.results', { count: services.length }) : t('numerology.allServices')}
                        </span>
                        <div className="h-[1px] flex-1 bg-[#E1D8D0]" />
                    </div>

                    <div className="mb-20">
                        <NumerologyGrid services={services} isLoading={isLoading} />
                    </div>
                </div>
            </main>
        </div >
    );
}

