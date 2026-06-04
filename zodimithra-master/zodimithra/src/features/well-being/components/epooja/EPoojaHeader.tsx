import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

import WellbeingBg from "@/assets/well-being/wellbeing-bg.png";

interface EPoojaHeaderProps {
    search: string;
    onSearch: (val: string) => void;
}

export default function EPoojaHeader({ search, onSearch }: EPoojaHeaderProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [isSearching, setIsSearching] = useState(false);
    const [localQuery, setLocalQuery] = useState(search);
    const { isNativeApp, statusBarHeight } = useNativeApp();

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(localQuery);
        }, 500);
        return () => clearTimeout(timer);
    }, [localQuery]);

    useEffect(() => {
        setLocalQuery(search);
    }, [search]);

    return (
        <header
            className={`px-5 fixed top-0 w-full z-50 transition-all duration-300 ${isSearching
                ? "bg-white border-b border-zinc-100 pb-2"
                : "bg-[#2D110D] overflow-hidden rounded-b-[12px] shadow-lg shadow-black/50 pb-4"
                }`}
            style={{ paddingTop: isNativeApp ? statusBarHeight : isSearching ? 20 : 50 }}
        >
            {!isSearching ? (
                <>
                    {/* Background Pattern */}
                    <div className="absolute -top-[20px] -right-[35px] pointer-events-none opacity-10">
                        <img src={WellbeingBg} alt="" className='h-36 w-36' />
                    </div>

                    <div className="flex justify-between items-center relative z-10">
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => navigate(-1)}
                                className="text-[#EBB863] p-1 -ml-2 rounded-full hover:bg-white/10 transition-colors"
                            >
                                <ChevronLeft size={28} strokeWidth={2} />
                            </button>
                            <div className="flex flex-col justify-center">
                                <p className="text-md tracking-wide font-semibold text-[#EBB863] m-0 leading-tight">
                                    {t('epooja.vipBanner.title')}
                                </p>
                                <p className="text-xs text-[#EBB863]/70 font-light mt-0.5">
                                    {t('wellBeing.header.subtitle')}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsSearching(true)}
                            className="w-10 h-10 rounded-full bg-[#EFE8E0] flex items-center justify-center text-[#2D110D] active:scale-95 transition-all shadow-sm"
                        >
                            <Search size={20} strokeWidth={2.5} />
                        </button>
                    </div>
                </>
            ) : (
                <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                        <input
                            autoFocus
                            type="text"
                            placeholder={t('epooja.header.searchPlaceholder')}
                            className="w-full bg-zinc-100/70 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-[#683F27] outline-none"
                            value={localQuery}
                            onChange={(e) => setLocalQuery(e.target.value)}
                        />
                        {localQuery && (
                            <button
                                onClick={() => setLocalQuery('')}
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
                            onSearch('');
                        }}
                        className="text-sm font-semibold text-[#683F27]"
                    >
                        {t('epooja.header.cancel')}
                    </button>
                </div>
            )}
        </header>
    );
}