import { useState, useRef, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { useGetVedikaHoroscopeQuery } from '@/store/home/api/home-api';
import { useGetPlanetPositionQuery } from '@/store/calendar/api/calendar-api';
import { fetchCoordinates } from '@/utils/common-utils';
import { toWesternSign } from '@/utils/zodiac-mapping';
import Sparkle from '@/assets/home/sparkle.png';
import Moon from '@/assets/home/moon.png';
import Sun from '@/assets/home/sun.png';
import Star from '@/assets/home/star2icon.png';

const normalizeText = (value?: string) =>
    (value || '')
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();

const findPlanet = (planets: any[], aliases: string[]) => {
    const normalizedAliases = aliases.map(normalizeText);
    return planets.find((planet: any) => {
        const candidates = [
            planet?.name,
            planet?.display_name,
            planet?.label,
            planet?.planet,
            planet?.body,
            planet?.rasi?.name,
            planet?.rashi?.name,
            planet?.rasi?.vedic_name,
            planet?.rashi?.vedic_name,
        ].filter(Boolean).map(normalizeText);

        return candidates.some((candidate: string) =>
            normalizedAliases.some((alias) => candidate === alias || candidate.includes(alias) || alias.includes(candidate))
        );
    });
};


export default function CosmicEnergy({ zodiacSign, memberData, isUser }: { zodiacSign: string, memberData?: any, isUser?: boolean }) {
    const { t, i18n } = useTranslation();

    const { data: horoscopeData, isLoading, isError } = useGetVedikaHoroscopeQuery(
        { rashi: zodiacSign, period: 'daily', lang: i18n.language },
        { skip: !zodiacSign }
    );

    const description = horoscopeData?.data?.summary;
    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const textRef = useRef<HTMLParagraphElement>(null);

    const [latitude, setLatitude] = useState<string>('');
    const [longitude, setLongitude] = useState<string>('');
    const [coordsForMember, setCoordsForMember] = useState(null);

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

        if (isUser) {
            const location = memberData.current_location || memberData.birth_place;
            if (location) {
                fetchCoordinates(location)
                    .then((coords) => {
                        if (coords) {
                            setLatitude(coords.latitude);
                            setLongitude(coords.longitude);
                        } else {
                            setLatitude('10.98');
                            setLongitude('76.23');
                        }
                        setCoordsForMember(memberData);
                    })
                    .catch(() => {
                        setLatitude('10.98');
                        setLongitude('76.23');
                        setCoordsForMember(memberData);
                    });
            } else {
                setLatitude('10.98');
                setLongitude('76.23');
                setCoordsForMember(memberData);
            }
        } else {
            if (memberData.current_latitude && memberData.current_longitude) {
                setLatitude(String(memberData.current_latitude));
                setLongitude(String(memberData.current_longitude));
            } else if (memberData.latitude && memberData.longitude) {
                setLatitude(String(memberData.latitude));
                setLongitude(String(memberData.longitude));
            } else {
                setLatitude('10.98');
                setLongitude('76.23');
            }
            setCoordsForMember(memberData);
        }
    }, [memberData, isUser]);

    const datetimeIso = useMemo(() => {
        let d = new Date();
        if (memberData?.date_of_birth) {
            try {
                if (memberData.birth_time) {
                    const [year, month, day] = memberData.date_of_birth.split('-');
                    const [hours, minutes] = memberData.birth_time.split(':');
                    d = new Date(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes), 0);
                } else {
                    d = new Date(memberData.date_of_birth);
                }
            } catch (e) {
                d = new Date();
            }
        }

        if (isNaN(d.getTime())) {
            d = new Date();
        }

        if (!memberData?.date_of_birth) {
            d.setSeconds(0, 0);
            const minutes = d.getMinutes();
            d.setMinutes(minutes - (minutes % 5));
        }

        return d.toISOString().split('.')[0] + 'Z';
    }, [memberData]);
    const hasCoords = !!latitude && !!longitude && coordsForMember === memberData;

    const { data: planetData, isLoading: isPlanetLoading } = useGetPlanetPositionQuery(
        { datetime: datetimeIso, coordinates: `${latitude},${longitude}`, ayanamsa: 1, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !hasCoords }
    );

    const planets: any[] = planetData?.planet_position || [];
    const sunPlanet = findPlanet(planets, [
        'Sun', 'Surya', 'Ravi', 'Aditya', 'Bhanu',
        t('home.cosmicEnergy.planets.sun'),
    ]);
    const moonPlanet = findPlanet(planets, [
        'Moon', 'Chandra', 'Soma', 'Indu', 'Sashi', 'Shashi',
        t('home.cosmicEnergy.planets.moon'),
    ]);
    const risingPlanet = findPlanet(planets, [
        'Ascendant', 'Lagna', 'Lagnam',
        t('home.cosmicEnergy.planets.raising'),
    ]);

    const sunRasi = sunPlanet?.rasi?.name || sunPlanet?.rashi?.name || sunPlanet?.rasi?.vedic_name || sunPlanet?.rashi?.vedic_name;
    const moonRasi = moonPlanet?.rasi?.name || moonPlanet?.rashi?.name || moonPlanet?.rasi?.vedic_name || moonPlanet?.rashi?.vedic_name;
    const risingRasi = risingPlanet?.rasi?.name || risingPlanet?.rashi?.name || risingPlanet?.rasi?.vedic_name || risingPlanet?.rashi?.vedic_name;

    const sunSign = toWesternSign(sunRasi);
    const moonSign = toWesternSign(moonRasi);
    const risingSign = toWesternSign(risingRasi);

    const getLocalizedZodiacSign = (sign?: string) => {
        if (!sign || sign === '—') return '—';
        return t(`zodiac.${sign}`, { defaultValue: sign });
    };

    useEffect(() => {
        const checkOverflow = () => {
            if (textRef.current) {
                const el = textRef.current;
                const wasExpanded = isExpanded;
                if (!wasExpanded) {
                    setIsOverflowing(el.scrollHeight > el.clientHeight);
                }
            }
        };

        const timer = setTimeout(checkOverflow, 100);
        window?.addEventListener('resize', checkOverflow);

        return () => {
            clearTimeout(timer);
            window?.removeEventListener('resize', checkOverflow);
        };
    }, [description, isExpanded, isLoading]);

    const signSkeleton = <span className="inline-block w-14 h-2.5 bg-[#e8ded3] rounded-full animate-pulse" />;

    const isActuallyLoading = isPlanetLoading || !latitude;

    return (
        <section className="bg-gradient-to-b from-bg-secondary  to-bg-secondary/60 shadow-[0_2px_10px_rgba(0,0,0,0.6)] border border-[#F2E5B5] rounded-[24px] p-4 mb-4 ">
            <div className="flex items-center gap-2 mb-3">
                <img src={Sparkle} alt="sparkle" className="w-4 h-4" />
                <h1 className="text-lg font-bold  text-text-background ">{t('home.cosmicEnergy.title')}</h1>
            </div>

            {isLoading ? (
                <div className="space-y-2 animate-pulse mb-4">
                    <div className="h-2.5 bg-[#E8DED3] rounded-full w-full" />
                    <div className="h-2.5 bg-[#E8DED3] rounded-full w-[85%]" />
                    <div className="h-2.5 bg-[#E8DED3] rounded-full w-[70%]" />
                </div>
            ) : isError || !description ? (
                <p className="text-[13px] text-[#4A3A2C] font-medium leading-relaxed mb-4">
                    {t('home.cosmicEnergy.unableToLoad')}
                </p>
            ) : (
                <div className="mb-4">
                    <p
                        ref={textRef}
                        className={`text-[13px] text-text-primary font-medium leading-relaxed ${!isExpanded ? 'line-clamp-3' : ''}`}
                    >
                        {description}
                    </p>
                    {isOverflowing && !isExpanded && (
                        <span
                            onClick={() => setIsExpanded(true)}
                            className="font-bold cursor-pointer text-[13px] text-text-primary mt-1 inline-block"
                        >
                            {t('home.cosmicEnergy.readMore')}
                        </span>
                    )}
                    {isOverflowing && isExpanded && (
                        <span
                            onClick={() => setIsExpanded(false)}
                            className="font-bold cursor-pointer text-[13px] text-text-primary mt-1 inline-block"
                        >
                            {t('home.cosmicEnergy.readLess')}
                        </span>
                    )}
                </div>
            )}

            <div className="flex justify-between gap-2 mb-5">
                <div className="flex-1 min-w-0 rounded-[16px] border border-black/30 bg-bg-tertiary px-1 py-2 flex flex-col items-center justify-between min-h-[94px]">
                    <div className="text-[#F2CD80] mb-1">
                        <img src={Moon} alt="moon" className="w-4 h-4" />
                    </div>
                    <span className="text-[#A66E38] text-[10px] font-semibold text-center leading-tight mb-0.5 whitespace-nowrap">{t('home.cosmicEnergy.planets.moon')}</span>
                    <span className="flex h-[2.5em] w-full items-center justify-center px-1 text-[11px] font-extrabold leading-tight text-center text-text-primary break-words line-clamp-2">
                        {isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(moonSign)}
                    </span>
                </div>

                <div className="flex-1 min-w-0 rounded-[16px] border border-black/30 bg-bg-tertiary px-1 py-2 flex flex-col items-center justify-between min-h-[94px]">
                    <div className="text-[#F2A900] mb-1">
                        <img src={Sun} alt="moon" className="w-4 h-4" />
                    </div>
                    <span className="text-[#A66E38] text-[10px] font-semibold text-center leading-tight mb-0.5 whitespace-nowrap">{t('home.cosmicEnergy.planets.sun')}</span>
                    <span className="flex h-[2.5em] w-full items-center justify-center px-1 text-[11px] font-extrabold leading-tight text-center text-text-primary break-words line-clamp-2">
                        {isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(sunSign)}
                    </span>
                </div>

                <div className="flex-1 min-w-0 rounded-[16px] border border-black/30 bg-bg-tertiary px-1 py-2 flex flex-col items-center justify-between min-h-[94px]">
                    <div className="text-[#F2CD80] mb-1">
                        <img src={Star} alt="moon" className="w-4 h-4" />
                    </div>
                    <span className="text-[#A66E38] text-[10px] font-semibold text-center leading-tight mb-0.5 whitespace-nowrap">{t('home.cosmicEnergy.planets.raising')}</span>
                    <span className="flex h-[2.5em] w-full items-center justify-center px-1 text-[11px] font-extrabold leading-tight text-center text-text-primary break-words line-clamp-2">
                        {isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(risingSign)}
                    </span>
                </div>
            </div>

            {(isOverflowing || isExpanded) && !isLoading && !isError && (
                <div
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-[#D35A3D] font-semibold text-sm cursor-pointer hover:opacity-80 transition-opacity"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                    <h1 className='text-sm font-semibold'>{isExpanded ? t('home.cosmicEnergy.readLess') : t('home.cosmicEnergy.readFull')}</h1>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`ml-1 transition-transform ${isExpanded ? '-rotate-90' : ''}`}><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </div>
            )}
        </section>
    );
}
