import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetAuspiciousPeriodQuery } from '@/store/calendar/api/calendar-api';
import { zodiacLuckyData } from '@/utils/zodiac-mapping';
import { fetchCoordinates } from '@/utils/common-utils';
import Love from '@/assets/home/loveicon.png';
import Star from '@/assets/home/staricon.png';
import Time from '@/assets/home/timeicon.png';

export default function LuckyInfo({ zodiacSign, memberData }: { zodiacSign: string, memberData?: any }) {
    const { t } = useTranslation();
    // Coordinates for "now"
    const [latitude, setLatitude] = useState<string>('');
    const [longitude, setLongitude] = useState<string>('');
    const [coordsForMember, setCoordsForMember] = useState<any>(null);

    useEffect(() => {
        // Reset coordinates to trigger loading state when member changes
        setLatitude('');
        setLongitude('');
        setCoordsForMember(null);

        if (!memberData) {
            setLatitude('10.98');
            setLongitude('76.23');
            setCoordsForMember(memberData);
            return;
        }

        // Use current_latitude and current_longitude if available
        if (memberData.current_latitude && memberData.current_longitude) {
            setLatitude(String(memberData.current_latitude));
            setLongitude(String(memberData.current_longitude));
            setCoordsForMember(memberData);
            return;
        }

        // Fallback to birth location coordinates
        if (memberData.latitude && memberData.longitude) {
            setLatitude(String(memberData.latitude));
            setLongitude(String(memberData.longitude));
            setCoordsForMember(memberData);
            return;
        }

        // Fetch coordinates based on location name
        const location = memberData.current_location ?? memberData.birth_place;
        if (location) {
            fetchCoordinates(location).then((coords) => {
                if (coords) {
                    setLatitude(coords.latitude);
                    setLongitude(coords.longitude);
                } else {
                    setLatitude('10.98');
                    setLongitude('76.23');
                }
                setCoordsForMember(memberData);
            }).catch(() => {
                setLatitude('10.98');
                setLongitude('76.23');
                setCoordsForMember(memberData);
            });
        } else {
            setLatitude('10.98');
            setLongitude('76.23');
            setCoordsForMember(memberData);
        }
    }, [memberData]);

    // Stabilize datetime to the nearest 5 minutes
    const todayIso = useMemo(() => {
        const d = new Date();
        d.setSeconds(0, 0);
        const minutes = d.getMinutes();
        d.setMinutes(minutes - (minutes % 5));

        return d.toISOString().split('.')[0] + 'Z';
    }, [memberData]);

    const hasCoords = !!latitude && !!longitude && coordsForMember === memberData;

    const { data: auspiciousData, isLoading: isAuspiciousLoading } = useGetAuspiciousPeriodQuery(
        { datetime: todayIso, coordinates: `${latitude},${longitude}`, ayanamsa: 1, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !hasCoords }
    );

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return '';
        try {
            const date = new Date(timeStr);
            if (isNaN(date.getTime())) return '';
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        } catch {
            return '';
        }
    };

    const abhijitMuhurat = auspiciousData?.muhurat?.find((m: any) =>
        m.name.toLowerCase().includes('abhijit')
    );
    const auspiciousTime = abhijitMuhurat?.period?.[0]?.start
        ? formatTime(abhijitMuhurat.period[0].start)
        : '12:01 PM';

    // Normalize sign to match our mapping keys (e.g., 'Aries', 'Taurus')
    const normalizedSign = zodiacSign.charAt(0).toUpperCase() + zodiacSign.slice(1).toLowerCase();
    const luckyData = zodiacLuckyData[normalizedSign] || { color: '—', colorCode: '#E5E7EB', number: '—' };

    const isLoading = isAuspiciousLoading || !latitude;
    const skeleton = <div className="h-4 w-12 bg-white/20 animate-pulse rounded" />;

    return (
        <section className="flex justify-between gap-3 mb-3">
            <div className="flex-1 bg-gradient-to-r border border-white/40 shadow-lg shadow-black/50 from-[#6B1C10]/85 via-[#6B1C10] to-[#6B1C10]/85 rounded-[16px] py-3 px-1 flex flex-col items-center justify-center ">
                <img src={Love} className="h-4 w-4 " />
                <span className="text-[10px] font-medium text-text-light/80 pt-1">{t('home.luckyInfo.lucky')}</span>
                <span className="text-[12px] font-extrabold text-text-light">
                    {isLoading ? skeleton : t(`colors.${luckyData.color}`)}
                </span>
            </div>

            <div className="flex-1 bg-gradient-to-r border border-white/40 shadow-lg shadow-black/50 from-[#6B1C10]/85 via-[#6B1C10] to-[#6B1C10]/85 rounded-[16px] py-3 px-1 flex flex-col items-center justify-center ">
                <img src={Star} className="h-4 w-4 " />
                <span className="text-[10px] font-medium text-text-light/80 pt-1">{t('home.luckyInfo.number')}</span>
                <span className="text-[12px] font-extrabold text-text-light">
                    {isLoading ? skeleton : luckyData.number}
                </span>
            </div>

            <div className="flex-1 bg-gradient-to-r border border-white/40 shadow-lg shadow-black/50 from-[#6B1C10]/85 via-[#6B1C10] to-[#6B1C10]/85 rounded-[16px] py-3 px-1 flex flex-col items-center justify-center ">
                <img src={Time} className="h-4 w-4" />
                <span className="text-[10px] font-medium text-text-light/80 text-center leading-[1.1] pt-1">{t('home.luckyInfo.auspiciousTime')}</span>
                <span className="text-[12px] font-extrabold text-text-light whitespace-nowrap mt-[2px]">
                    {isLoading ? skeleton : auspiciousTime}
                </span>
            </div>
        </section>
    );
}