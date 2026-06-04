import { useMemo, useState, useEffect } from 'react';
import { fetchCoordinates, getPanchangamForCoordinates } from '@/utils/common-utils';
import PanchangHeader from '../components/panchang/PanchangHeader';
import PanchangDateLocation from '../components/panchang/PanchangDateLocation';
import SunMoonCard from '../components/panchang/SunMoonCard';
import AuspiciousTimesSection from '../components/panchang/AuspiciousTimesSection';
import PanchangTable from '../components/panchang/PanchangTable';
import HinduCalendarCard from '../components/panchang/HinduCalendarCard';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';
import { Search } from 'lucide-react';
import AppBar from '@/features/shared/components/AppBar';
export default function PanchangDetailsPage() {
    const { t, i18n } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const today = useMemo(() => new Date(), []);
    const user = useSelector((state: RootState) => state.auth.user);
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const [coordinates, setCoordinates] = useState<string>('10.98,76.23'); // Default fallback
    const [coordsResolved, setCoordsResolved] = useState<boolean>(false);

    useEffect(() => {
        const place = user?.current_location || user?.birth_place;
        if (!place) {
            setCoordsResolved(true);
            return;
        }

        const loadCoords = async () => {
            const result = await fetchCoordinates(place);
            if (result) {
                setCoordinates(`${result.latitude},${result.longitude}`);
            }
            setCoordsResolved(true);
        };
        loadCoords();
    }, [user?.current_location, user?.birth_place]);

    const panchangData = useMemo(() => {
        if (!coordsResolved) return null;
        return getPanchangamForCoordinates(today, coordinates);
    }, [coordsResolved, coordinates, today]);

    const formatTime = (timeValue?: string | Date | null) => {
        if (!timeValue) return '--:--';
        try {
            const date = timeValue instanceof Date ? timeValue : new Date(timeValue);
            if (isNaN(date.getTime())) return typeof timeValue === 'string' ? timeValue : '--:--'; // Handle non-date strings gracefully
            return format(date, 'h:mm a');
        } catch {
            return typeof timeValue === 'string' ? timeValue : '--:--';
        }
    };

    const formatRange = (start?: string | Date | null, end?: string | Date | null) => {
        if (!start || !end) return '--:--';
        return `${formatTime(start)} - ${formatTime(end)}`;
    };

    const dateMeta = today.toLocaleDateString(i18n.language || 'en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    }).replace(/,/g, ' |');

    const getActiveItem = <T extends { startTime: Date; endTime: Date }>(items?: T[], targetDate: Date = new Date()) => {
        if (!items || items.length === 0) return undefined;
        const targetTime = targetDate.getTime();
        const active = items.find((item) => {
            const start = new Date(item.startTime).getTime();
            const end = new Date(item.endTime).getTime();
            return start <= targetTime && targetTime <= end;
        });
        return active || items[0]; // fallback to first item if none active
    };

    const activeTithi = getActiveItem(panchangData?.tithiTransitions, today);
    const activeKarana = getActiveItem(panchangData?.karanaTransitions, today);
    const activeNakshatra = getActiveItem(panchangData?.nakshatraTransitions, today);
    const activeYoga = getActiveItem(panchangData?.yogaTransitions, today);

    if (!coordsResolved || !panchangData) return <GlobalLoader />;

    return (
        <div className="flex flex-col pb-8  min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 50 : 70 }}>
            {/* <PanchangHeader /> */}
              <AppBar
                title={t('tools.panchang.page.title')}
                showBackButton
                onClick={() => navigate(-1)}
                image={loveCalcBg}
                 imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            />

            <div className="px-5 mt-2 flex flex-col">
                <PanchangDateLocation
                    dateLabel={t('tools.panchang.page.today')}
                    dateMeta={dateMeta}
                    location={user?.current_location || user?.birth_place || t('tools.panchang.page.unknownLocation')}
                />

                <SunMoonCard
                    data={{
                        sunrise: formatTime(panchangData.sunrise),
                        sunset: formatTime(panchangData.sunset),
                        moonrise: formatTime(panchangData.moonrise),
                        moonset: formatTime(panchangData.moonset)
                    }}
                />

                <AuspiciousTimesSection
                    data={{
                        abhijeetMuhurat: formatRange(panchangData.abhijitMuhurta?.start, panchangData.abhijitMuhurta?.end),
                        guliKaal: formatRange(panchangData.gulikaKalam?.start, panchangData.gulikaKalam?.end),
                        rahuKaal: formatRange(panchangData.rahuKalamStart, panchangData.rahuKalamEnd),
                        yamghantKaal: formatRange(panchangData.yamagandaKalam?.start, panchangData.yamagandaKalam?.end)
                    }}
                />

                <PanchangTable
                    data={{
                        tithi: activeTithi
                            ? `${activeTithi.name} ${t('tools.panchang.table.at')} ${formatTime(activeTithi.startTime)}`
                            : '--',
                        karan: activeKarana?.name || '--',
                        nakshatra: activeNakshatra
                            ? `${activeNakshatra.name} ${formatTime(activeNakshatra.startTime)}`
                            : '--',
                        yog: activeYoga
                            ? `${activeYoga.name} ${formatTime(activeYoga.startTime)}`
                            : '--',
                        karanTime: activeKarana?.startTime ? formatTime(activeKarana.startTime) : '--'
                    }}
                />

                <HinduCalendarCard
                    data={{
                        vikram: panchangData.samvat?.vikram,
                        shaka: panchangData.samvat?.shaka,
                        month: panchangData.masa?.name || '--',
                        paksha: panchangData.paksha || '--'
                    }}
                />
            </div>
        </div>
    );
}
