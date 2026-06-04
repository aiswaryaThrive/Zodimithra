import React, { useState, useEffect } from 'react';
import { VASTU_ROOMS, getVastuStatusAndMessage, buildVastuRoomsFromApi } from '../components/vastu-compass/VastuCompassConfig';
import VastuCompassDial from '../components/vastu-compass/VastuCompassDial';
import { useGetVastuRulesQuery } from '@/store/vastu/api/vastu-api';

import AppBar from '@/features/shared/components/AppBar';
import VastuBg from '@/assets/profile/vastu.png';
import { Search, X } from 'lucide-react';
import VastuCompassBanner from '../components/vastu-compass/VastuCompassBanner';
import VastuRoomCategories from '../components/vastu-compass/VastuRoomCategories';
import VastuCompassStatus from '../components/vastu-compass/VastuCompassStatus';
import VastuDirectionGuide from '../components/vastu-compass/VastuDirectionGuide';
import VastuTipCard from '../components/vastu-compass/VastuTipCard';
import { useNativeApp } from '@/context/NativeAppContext';
import { Trans, useTranslation } from 'react-i18next';

export default function VastuCompassPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const { data: rulesData } = useGetVastuRulesQuery(searchTerm || undefined);

    // Debounce search term
    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchTerm(searchQuery);
        }, 500);
        return () => clearTimeout(handler);
    }, [searchQuery]);

    const [selectedRoomId, setSelectedRoomId] = useState<string>('bedroom');
    const [degree, setDegree] = useState<number>(0);

    const roomsConfig = React.useMemo(() => {
        if (rulesData && rulesData.length > 0) {
            return buildVastuRoomsFromApi(rulesData, !!searchTerm);
        }
        if (searchTerm) return {}; // If searching but no results
        return VASTU_ROOMS;
    }, [rulesData, searchTerm]);

    const activeRoom = roomsConfig[selectedRoomId]
        || Object.values(roomsConfig)[0]
        || VASTU_ROOMS['bedroom'];

    // Update selected Room ID if the active one changes due to filter
    React.useEffect(() => {
        if (activeRoom && activeRoom.id !== selectedRoomId) {
            setSelectedRoomId(activeRoom.id);
        }
    }, [activeRoom, selectedRoomId]);

    const { status, message, tip } = getVastuStatusAndMessage(activeRoom, degree);

    return (
        <div className="min-h-screen bg-bg-primary flex flex-col pb-10">
            {!isSearching ? (
                <AppBar
                    title={t('tools.vastuCompassBanner.title')}
                    subtitle={t('tools.vastuCompassBanner.label')}
                    image={VastuBg}
                    showBackButton
                    rightChildren={
                        <button
                            onClick={() => setIsSearching(true)}
                            className="p-2 rounded-full bg-white/10 text-[#FFC227] hover:bg-white/20 transition-all active:scale-95"
                        >
                            <Search size={22} />
                        </button>
                    }
                />
            ) : (
                <header className="px-2 pt-4 pb-2 flex items-center justify-between fixed bg-[#2D110D] top-0 z-50 w-full border-b border-white/10" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                    <div className="flex-1 px-4 flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#BDB09F]" size={18} />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Find a room..."
                                className="w-full bg-white/10 border-none rounded-full py-2.5 pl-10 pr-4 text-sm text-white focus:ring-1 focus:ring-[#FFC227] outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#BDB09F]"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => {
                                setIsSearching(false);
                                setSearchQuery('');
                                setSearchTerm('');
                            }}
                            className="text-sm font-semibold text-[#FFC227]"
                        >
                            Cancel
                        </button>
                    </div>
                </header>
            )}

            <main className={`px-5 flex-1 mt-2 ${isNativeApp ? 'pt-[80px]' : 'pt-[70px]'}`}>
                <VastuCompassBanner />

                <VastuRoomCategories
                    roomsConfig={roomsConfig}
                    selectedRoomId={selectedRoomId}
                    onSelectRoom={setSelectedRoomId}
                />

                <div className="flex flex-col items-center px-4 pt-[4px] pb-0 mb-4">
                    <div className="font-sans font-normal text-[11.3px] leading-[17px] text-black text-center">
                        <Trans
                            i18nKey="tools.vastuCompassPage.directionPrompt"
                            t={t}
                            values={{ room: activeRoom.label }}
                            components={{ room: <span className="font-semibold text-[#7D5137]" /> }}
                        />
                    </div>
                </div>

                <VastuCompassDial degree={degree} onDegreeChange={setDegree} />

                <VastuCompassStatus status={status} message={message} />

                <VastuDirectionGuide activeRoom={activeRoom} />

                <VastuTipCard roomId={activeRoom.id} tip={tip} />
            </main>
        </div>
    );
}
