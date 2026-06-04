import { Star, User } from 'lucide-react';
import fallback from '@/assets/shared/fallback.png';
import type { Healer } from '@/types/well-being/healing-types';

import { useNavigate } from 'react-router-dom';
import { formatPlays } from '@/utils/common-utils';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

interface HealerProps {
    healer: Healer;
}

export default function HealerCard({ healer }: HealerProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { showPayments } = useNativeApp();

    const handleBook = () => {
        navigate(`/well-being/book/healing/${healer.id}`);
    };

    return (
        <div
            className="bg-[#FFFBF8] rounded-[24px] overflow-hidden border border-[#EBE3DC]/50 shadow-[0_4px_20px_rgba(45,17,13,0.08)] flex flex-col w-full mb-0.5"
        >
            {/* Top Cover Section */}
            <div className="h-[180px] w-full relative">
                <img
                    src={healer.cover_image || healer.image}
                    alt={healer.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                />
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col">
                <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-[19px] font-heading font-bold text-text-primary capitalize">
                        {healer.name}
                    </h3>
                    {/* Rating Badge */}
                    {healer?.rating !== undefined && healer?.rating !== null ? (
                        <div className="bg-[#1A0C05] rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm shrink-0">
                            <Star size={14} className="fill-[#FFB800] text-[#FFB800]" />
                            <span className="text-[13px] font-bold text-white">{healer.rating}</span>
                        </div>
                    ) : null}
                </div>

                {
                    healer.services.length > 0 && (
                        <p className="text-[14px] font-medium text-text-primary/80 mb-4">
                            {healer.services.map(s => s.name).join(' · ')}
                        </p>
                    )
                }

                {/* Info Row: Languages + Exp */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {healer.languages.map((lang) => (
                            <span key={lang} className="text-[#1A0C05] text-[13px] font-medium">
                                {lang}
                            </span>
                        ))}
                        <span className="text-[#1A0C05] text-[13px] font-medium">
                            {t('wellBeing.healingPage.healerCard.experience', { years: healer.experience })}
                        </span>
                    </div>
                    {showPayments && healer.session_price != null && (
                        <span className="text-text-primary text-[18px] font-bold shrink-0">
                            ₹{healer.session_price}
                        </span>
                    )}
                </div>

                {/* Gold Divider */}
                <div className="h-[1px] w-full bg-text-foreground/40 my-5" />

                {/* Bottom Footer Actions */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-text-primary">
                        <User size={18} strokeWidth={1.5} />
                        <span className="text-[14px] font-medium">{t('wellBeing.healingPage.healerCard.sessions', { count: formatPlays(Number(healer.total_sessions)) })}</span>
                    </div>
                    <button
                        onClick={handleBook}
                        className="bg-[#1A0C05] text-white px-7 py-3 rounded-[16px] text-[14px] font-bold shadow-md active:scale-95 transition-all"
                    >
                        {t('wellBeing.healingPage.healerCard.bookSession')}
                    </button>
                </div>
            </div>
        </div>
    );
}
