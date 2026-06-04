import { useState, useEffect } from 'react';
import { SlidersHorizontal, User, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AstrologyHeader from '../components/AstrologyHeader';
import AstrologerCard from '../components/AstrologerCard';
import CategoryFilters from '../components/CategoryFilters';
import { useGetAstrologersQuery, useGetSpecializationsQuery } from '@/store/astrologers/astrologers-api';
import { useGetLiveSessionsQuery } from '@/store/live-sessions/api/live-sessions-api';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import type { AstrologerResponse } from '@/types/astrologers/astrologer-types';
import type { LiveSession } from '@/types/live-sessions/live-sessions-types';
import { useNativeApp } from '@/context/NativeAppContext';
import LiveAstrologers from '../components/LiveAstrologers';

export default function AstrologyPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [astrologerType, setAstrologerType] = useState<'Astrologers' | 'AI Astrologers'>('Astrologers');
    const { data: astrologersResponse, isLoading, isError } = useGetAstrologersQuery();
    const { data: specializations } = useGetSpecializationsQuery();
    const { data: liveSessionsResponse, isLoading: isLoadingSessions } = useGetLiveSessionsQuery();

    if (showPayments === false) {
        return null;
    }

    const astrologers = astrologersResponse?.data || [];
    const sessions = liveSessionsResponse?.data?.livesessions || [];

    // Filter sessions to get unique authors, skipping those without an author
    const uniqueLiveSessions = sessions.reduce((acc: LiveSession[], current) => {
        if (!current.author_id || !current.author) return acc;

        const x = acc.find(item => item.author_id === current.author_id);
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []);

    const categories = ['All', ...(specializations?.map(s => s.name) || [])];

    const typeFilteredAstrologers = astrologers.filter(a => astrologerType === 'AI Astrologers' ? a.is_ai : !a.is_ai);

    const filteredAstrologers = selectedCategory === 'All'
        ? typeFilteredAstrologers
        : typeFilteredAstrologers.filter(a => a.specializations?.includes(selectedCategory));

    const popularAstrologers = filteredAstrologers.filter((a) => a.is_popular);
    const regularAstrologers = filteredAstrologers.filter((a) => !a.is_popular);

    if (isLoading) {
        return <GlobalLoader />;
    }

    if (isError) {
        return (
            <div className="flex flex-col pb-8 items-center justify-center min-h-[400px]">
                <p className="text-text-secondary">{t('astrology.messages.loadError')}</p>
            </div>
        );
    }

    const renderAstrologerCard = (a: AstrologerResponse) => (
        <AstrologerCard
            key={a.id}
            name={a.name}
            specialties={a.specializations?.map(s => t(`specializations.${s}`, s)).join(', ') || t('astrology.card.specialtyGeneral')}
            languages={a.languages?.join(', ') || t('astrology.card.languageEnglish')}
            experience={parseInt(a.experience || '0') || 0}
            orders={`${a.total_sessions}`}
            rating={parseFloat(a.rating) || 0}
            image={a.image ? (a.image ?? "") : ""}
            callPrice={parseFloat(a.pricing?.call_price || '0') || 0}
            chatPrice={parseFloat(a.pricing?.chat_price || '0') || 0}
            videoPrice={parseFloat(a.pricing?.video_price || '0') || 0}
            isVerified={a.is_verified}
            isOnline={a.is_online}
            id={a.id}
        />
    );

    return (
        <div className="flex flex-col pb-8" style={{ paddingTop: isNativeApp ? statusBarHeight + 115 : 160 }}>
            <div className='w-full fixed top-0 bg-[#EACA96] z-50' style={{ paddingTop: isNativeApp ? statusBarHeight + 69 : 100 }}>
                <AstrologyHeader />
                {uniqueLiveSessions?.length > 0 ?
                    <LiveAstrologers sessions={uniqueLiveSessions} isLoading={isLoadingSessions} /> : null
                }
                <CategoryFilters
                    categories={categories}
                    selected={selectedCategory}
                    onSelect={setSelectedCategory}
                />

            </div>

            <div className={`${uniqueLiveSessions.length > 0 ? 'mt-28' : 'mt-0'}`} >
                {/* Filters */}
                <div className="px-5 mb-5 flex items-center gap-3">
                    <button className="flex items-center justify-center border border-[#E5E5E5] bg-text-light h-[40px] px-3.5 gap-2 rounded-[4px]">
                        <SlidersHorizontal size={15} className="text-text-primary" />
                        <span className="text-[10px] text-text-primary font-medium">{t('astrology.filters.filter')}</span>
                    </button>

                    <div className="flex bg-text-light rounded-[4px] h-[40px] flex-1 relative overflow-hidden">
                        <div
                            onClick={() => setAstrologerType('Astrologers')}
                            className={`flex-1 flex items-center justify-center gap-1.5 relative z-10 border-b-[3px] transition-colors ${astrologerType === 'Astrologers' ? 'border-[#3D1A05]' : 'border-transparent'}`}
                        >
                            <User size={15} className={astrologerType === 'Astrologers' ? 'text-text-primary' : 'text-text-primary'} />
                            <span className={`text-[11px] whitespace-nowrap font-medium ${astrologerType === 'Astrologers' ? 'text-text-primary' : 'text-text-primary'}`}>{t('astrology.filters.astrologers')}</span>
                        </div>
                        <div
                            onClick={() => setAstrologerType('AI Astrologers')}
                            className={`flex-1 flex items-center justify-center gap-1.5 relative z-10 border-b-[3px] transition-colors ${astrologerType === 'AI Astrologers' ? 'border-[#3D1A05]' : 'border-transparent'}`}
                        >
                            <Sparkles size={15} className={astrologerType === 'AI Astrologers' ? 'text-text-primary' : 'text-text-primary'} />
                            <span className={`text-[11px] font-medium whitespace-nowrap ${astrologerType === 'AI Astrologers' ? 'text-text-primary' : 'text-text-primary'}`}>{t('astrology.filters.aiAstrologers')}</span>
                        </div>
                    </div>
                </div>

                {/* Regular Astrologers */}
                {regularAstrologers.map(renderAstrologerCard)}

                {/* Most Popular section */}
                {popularAstrologers.length > 0 && (
                    <>
                        <div className="flex items-center justify-center my-4 gap-4 px-2">
                            <div className="h-[1px] flex-1 bg-[#A8A8A8]" />
                            <span className="text-[12px] font-semibold text-[#A8A8A8] tracking-wide ">{t('astrology.sections.popular')}</span>
                            <div className="h-[1px] flex-1 bg-[#A8A8A8]" />
                        </div>
                        {popularAstrologers.map(renderAstrologerCard)}
                    </>
                )}

                {filteredAstrologers.length === 0 && (
                    <div className="px-5 text-center mt-10">
                        <p className="text-text-secondary">{t('astrology.messages.noAstrologers', { type: astrologerType === 'AI Astrologers' ? 'AI ' : '' })}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
