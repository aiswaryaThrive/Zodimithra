import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { fetchCoordinates } from '@/utils/common-utils';
import CalendarHeader from '../components/CalendarHeader';
import CalendarGrid from '../components/CalendarGrid';
import DayDetails from '../components/DayDetails';
import TodayFavorable from '../components/TodayFavorable';
import { useGetPanchangQuery, useGetHolidaysQuery, useGetInauspiciousPeriodQuery, useGetAuspiciousPeriodQuery } from '@/store/calendar/api/calendar-api';
import { useNativeApp } from '@/context/NativeAppContext';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';

export default function CalendarPage() {
    const { t, i18n } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const today = new Date();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [selectedDate, setSelectedDate] = useState(today.getDate());
    const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
    const [selectedYear, setSelectedYear] = useState(today.getFullYear());

    const formattedDate = new Date(selectedYear, selectedMonth, selectedDate, 0, 0, 0).toISOString().split('.')[0] + 'Z';

    const user = useSelector((state: RootState) => state.auth.user);
    const [coordinates, setCoordinates] = useState<string>('10.98,76.23'); // Default fallback
    const [coordsResolved, setCoordsResolved] = useState<boolean>(false);
    const navigate = useNavigate()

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

    const { data: panchangData, isFetching: isPanchangFetching } = useGetPanchangQuery(
        { datetime: formattedDate, coordinates, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !coordsResolved }
    );
    const { data: inauspiciousData, isFetching: isInauspiciousFetching } = useGetInauspiciousPeriodQuery(
        { datetime: formattedDate, coordinates, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !coordsResolved }
    );
    const { data: auspiciousData, isFetching: isAuspiciousFetching } = useGetAuspiciousPeriodQuery(
        { datetime: formattedDate, coordinates, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !coordsResolved }
    );
    const { data: holidaysData, isFetching: isHolidaysFetching } = useGetHolidaysQuery({
        year: selectedYear,
        month: selectedMonth + 1,
        day: selectedDate,
        country: 'IN'
    });

    const todayHolidays = holidaysData || [];
    const isLoading = isPanchangFetching || isInauspiciousFetching || isAuspiciousFetching || isHolidaysFetching;

    // Derive active nakshatra for the selected date
    const activeNakshatra = (() => {
        const items = panchangData?.nakshatra;
        if (!items || items.length === 0) return undefined;
        const now = new Date();
        const isToday =
            selectedDate === now.getDate() &&
            selectedMonth === now.getMonth() &&
            selectedYear === now.getFullYear();
        const targetTime = isToday
            ? now.getTime()
            : new Date(selectedYear, selectedMonth, selectedDate, 12, 0, 0).getTime();
        const active = items.find((item: any) => {
            const start = new Date(item.start).getTime();
            const end = new Date(item.end).getTime();
            return start <= targetTime && targetTime <= end;
        });
        return active || items[0];
    })();

    const activeNakshatraName = activeNakshatra?.name;
    const activeNakshatraId = activeNakshatra?.id;

    useEffect(() => {
        if (panchangData) {
            console.log("Panchang Data fetched in CalendarPage:", panchangData);
        }
    }, [panchangData]);

    return (
        <div className="flex flex-col " style={{ paddingTop: isNativeApp ? statusBarHeight + 90 : 80 }}>
            <CalendarHeader />
            <CalendarGrid
                selectedDate={selectedDate}
                selectedMonth={selectedMonth}
                selectedYear={selectedYear}
                onDateSelect={setSelectedDate}
                onMonthChange={setSelectedMonth}
                onYearChange={setSelectedYear}
            />
            <DayDetails
                selectedDate={selectedDate}
                selectedMonth={selectedMonth}
                selectedYear={selectedYear}
                panchangData={panchangData}
                inauspiciousData={inauspiciousData}
                auspiciousData={auspiciousData}
                holidays={todayHolidays}
                isLoading={isLoading}
            />
            <TodayFavorable nakshatraName={activeNakshatraName} nakshatraId={activeNakshatraId} />

            {/* Shubh Din Finder Button */}
            <div className='px-4 -translate-y-6 mb-4'>
                <button
                    onClick={() => navigate('/tools/shubh-din')}
                    className="w-full border flex items-center mt-2 justify-center border-[#D49E6A] bg-bg-dark hover:bg-bg-secondary/80 text-text-light rounded-xl h-12 font-bold text-sm transition-colors"
                >
                    <Calendar size={20} strokeWidth={2} className="text-text-light mr-2 mb-0.5" /> {t('calendar.shubhDin.title')}
                </button>
            </div>

        </div>
    );
}
