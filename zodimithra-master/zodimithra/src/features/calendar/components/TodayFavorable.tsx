import { Calendar, Check, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { nakshatraActivities } from '@/data/nakshatra-activities';
import Bullet from "@/assets/common/bullet.png"

interface TodayFavorableProps {
    nakshatraName?: string;
    nakshatraId?: number;
}

const NAKSHATRA_BY_ID: Record<number, string> = {
    1: 'Ashwini',
    2: 'Bharani',
    3: 'Krittika',
    4: 'Rohini',
    5: 'Mrigashira',
    6: 'Ardra',
    7: 'Punarvasu',
    8: 'Pushya',
    9: 'Ashlesha',
    10: 'Magha',
    11: 'PurvaPhalguni',
    12: 'UttaraPhalguni',
    13: 'Hasta',
    14: 'Chitra',
    15: 'Swati',
    16: 'Vishakha',
    17: 'Anuradha',
    18: 'Jyeshta',
    19: 'Moola',
    20: 'PurvaAshadha',
    21: 'UttaraAshadha',
    22: 'Shravana',
    23: 'Dhanishta',
    24: 'Shatabhisha',
    25: 'PurvaBhadrapada',
    26: 'UttaraBhadrapada',
    27: 'Revati'
};

// Normalize the API name to match our key — e.g. "Purva Phalguni" → "PurvaPhalguni"
function normalizeNakshatraName(name: string): string {
    const stripped = name.replace(/\s+/g, '');
    const mappings: Record<string, string> = {
        'Mrigashirsha': 'Mrigashira',
        'Jyeshtha': 'Jyeshta',
        'Mula': 'Moola',
        'Dhanishtha': 'Dhanishta'
    };
    return mappings[stripped] || stripped;
}

const CustomBullet = () => (
    <div className="relative w-5 h-5 flex items-center justify-center shrink-0">
        <div className="absolute w-[18px] h-[18px] border border-[#f5d0a1] rounded-full opacity-60" />
        <div className="text-[#f5d0a1] text-[10px]">✦</div>
    </div>
);

export default function TodayFavorable({ nakshatraName, nakshatraId }: TodayFavorableProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    if (!nakshatraId && !nakshatraName) return null;

    const key = nakshatraId ? NAKSHATRA_BY_ID[nakshatraId] : (nakshatraName ? normalizeNakshatraName(nakshatraName) : '');
    if (!key) return null;

    const translatedActivities = t(`nakshatras.${key}`, { returnObjects: true }) as { favorable: string[]; notFavorable: string[] } | null;
    const activities = translatedActivities && typeof translatedActivities === 'object' && translatedActivities.favorable 
        ? translatedActivities 
        : (nakshatraActivities as Record<string, { favorable: string[]; notFavorable: string[] }>)[key];

    if (!activities) return null;

    const maxLen = Math.max(activities.favorable.length, activities.notFavorable.length);

    return (
        <div className="mx-4 mt-5 mb-8">
            <div className="p-4 bg-[#f1d1a1] rounded-[32px] font-sans">
                <div className="text-center mb-4">
                    <h2 className="text-text-background text-md font-semibold">{t('calendar.favorable.todayIs')}</h2>
                    <div className="h-[1px] bg-bg-dark w-3/4 mx-auto mt-2 opacity-40" />
                </div>

                <div className="relative">
                    {/* Card backgrounds — absolute so they don't affect grid row heights */}
                    <div className="absolute inset-0 grid grid-cols-2 gap-2 pointer-events-none">
                        <div className="bg-gradient-to-r from-[#530534]/80 border border-white  to-[#D25200] rounded-2xl shadow-lg shadow-black/30" />
                        <div className="bg-gradient-to-r from-[#530534]/80  to-[#D25200] border border-white rounded-2xl shadow-lg shadow-black/30" />
                    </div>

                    {/* Content grid — items in the same row share equal height automatically */}
                    <div className="relative grid grid-cols-2 gap-x-2">
                        {/* Column headers */}
                        <div className="flex flex-col items-start gap-1 px-4 pt-4 pb-5">
                            <Check size={20} className="text-green-600" />
                            <span className="text-sm font-semibold text-text-foreground leading-tight">{t('calendar.favorable.favorableFor')}</span>
                        </div>
                        <div className="flex flex-col items-start gap-1 px-4 pt-4 pb-5">
                            <X size={20} className="text-red-500" />
                            <span className="text-sm font-semibold text-text-foreground leading-tight">{t('calendar.favorable.notFavorableFor')}</span>
                        </div>

                        {/* Paired items — each index is one grid row, guaranteeing vertical alignment */}
                        {Array.from({ length: maxLen }).map((_, i) => {
                            const isLast = i === maxLen - 1;
                            const fav = activities.favorable[i];
                            const notFav = activities.notFavorable[i];
                            return (
                                <div key={i} className="contents">
                                    <div className={`flex items-start gap-2 px-4 ${isLast ? 'pb-4' : 'pb-5'}`}>
                                        {fav && (
                                            <>
                                                <img src={Bullet} className='h-3 w-3 mt-1' />
                                                <span className="text-xs text-text-light leading-snug">{fav}</span>
                                            </>
                                        )}
                                    </div>
                                    <div className={`flex items-start gap-2 px-4 ${isLast ? 'pb-4' : 'pb-5'}`}>
                                        {notFav && (
                                            <>
                                                <img src={Bullet} className='h-3 w-3 mt-1' />
                                                <span className="text-xs text-text-light leading-snug">{notFav}</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
}
