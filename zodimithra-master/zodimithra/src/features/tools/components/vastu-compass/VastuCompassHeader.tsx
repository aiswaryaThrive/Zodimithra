import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

interface VastuCompassHeaderProps {
    search: string;
    onSearch: (val: string) => void;
}

export default function VastuCompassHeader({ search, onSearch }: VastuCompassHeaderProps) {
    const navigate = useNavigate();
    const [isSearching, setIsSearching] = useState(false);
    const [localQuery, setLocalQuery] = useState(search);
    const { isNativeApp, statusBarHeight } = useNativeApp()

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(localQuery);
        }, 500);
        return () => clearTimeout(timer);
    }, [localQuery, onSearch]);

    return (
        <header className="px-4  pb-4 flex items-center justify-between fixed w-full top-0 z-50 bg-bg-primary" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
            {!isSearching ? (
                <>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate(-1)}
                            className=" rounded-full hover:bg-black/5 transition-colors"
                        >
                            <ChevronLeft size={30} className="text-[#BDB09F]" />
                        </button>
                        <p className="text-[17px] font-semibold text-text-primary">Vastu Compass</p>
                    </div>
                    <button
                        onClick={() => setIsSearching(true)}
                        className="p-2 rounded-full bg-[#E1D8D0] text-[#374151] hover:bg-zinc-300 transition-all active:scale-95"
                    >
                        <Search size={18} />
                    </button>
                </>
            ) : (
                <div className="flex-1 flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                        <input
                            autoFocus
                            type="text"
                            placeholder="Find a room..."
                            className="w-full bg-white/70 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-[#683F27] outline-none"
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
                        Cancel
                    </button>
                </div>
            )}
        </header>
    );
}
