import { useSelector } from 'react-redux';
import { useEffect, useState, useMemo } from "react";
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { RootState } from '@/store';
import { calculateLahiriAyanamsha, formatDegreesToDMS } from '@/utils/astrology-utils';
import { fetchCoordinates, getTimezoneOffsetFromCoords } from "@/utils/common-utils";
import { useGetPanchangQuery } from "@/store/calendar/api/calendar-api";
import { GlobalLoader } from '@/components/common/GlobalLoader';

import FreeKundliHeader from '../components/free-kundli/FreeKundliHeader';
import BirthDetailsCard from '../components/free-kundli/BirthDetailsCard';
import KundliPanchangDetailsCard from '../components/free-kundli/KundliPanchangDetailsCard';
import NavamsaChartCard from '../components/free-kundli/NavamsaChartCard';
import PlanetaryPositionsCard from '../components/free-kundli/PlanetaryPositionsCard';
import { useNativeApp } from '@/context/NativeAppContext';
import AppBar from '@/features/shared/components/AppBar';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';
export default function FreeKundliPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { i18n } = useTranslation();
    const user = useSelector((state: RootState) => state.auth.user);
    const { statusBarHeight, isNativeApp } = useNativeApp();

    // const birthDateStr = useMemo(() => {
    //     return user?.date_of_birth ? new Date(user.date_of_birth).toISOString() : new Date().toISOString();
    // }, [user?.date_of_birth]);

    const birthDateStr = useMemo(() => {
        const date = user?.date_of_birth
            ? new Date(user.date_of_birth)
            : new Date();

        return date.toISOString().split('.')[0] + 'Z';
    }, [user?.date_of_birth]);

    const birthDate = user?.date_of_birth ? new Date(user.date_of_birth) : new Date();
    const ayanamshaDecimal = calculateLahiriAyanamsha(birthDate);
    const ayanamshaFormatted = formatDegreesToDMS(ayanamshaDecimal);

    const [latitude, setLatitude] = useState<string>('—');
    const [longitude, setLongitude] = useState<string>('—');
    const [timezoneOffset, setTimezoneOffset] = useState<string>('+5.5');
    const [coordsResolved, setCoordsResolved] = useState(false);

    useEffect(() => {
        const place = user?.birth_place;
        if (!place) {
            setCoordsResolved(true);
            return;
        }

        const getCoordinates = async () => {
            const coords = await fetchCoordinates(place);
            if (coords) {
                setLatitude(coords.latitude);
                setLongitude(coords.longitude);

                const tzResult = getTimezoneOffsetFromCoords(coords.latitude, coords.longitude);
                if (tzResult) {
                    setTimezoneOffset(tzResult.offset);
                }
            }
            setCoordsResolved(true);
        };

        getCoordinates();
    }, [user?.birth_place]);

    const hasCoords = latitude !== '—' && longitude !== '—';

    // const { data: panchangData, isLoading: isPanchangLoading } = useGetPanchangQuery(
    //     {
    //         datetime: birthDateStr,
    //         coordinates: `${latitude},${longitude}`,
    //         ayanamsa: 1,
    //         lang: i18n.language
    //     },
    //     { skip: !hasCoords }
    // );

    const { data: panchangData, isLoading: isPanchangLoading } =
        useGetPanchangQuery(
            {
                datetime: birthDateStr,
                coordinates: `${latitude},${longitude}`,
                ayanamsa: 1,
                lang: (i18n.language || 'en').split('-')[0]
            },
            { skip: !hasCoords }
        );

    if (!coordsResolved || isPanchangLoading) return <GlobalLoader />;

    return (
        <div className="flex flex-col pb-4 min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 80 }}>
            {/* <FreeKundliHeader /> */}
            <AppBar
                title='Free Kundli'
                showBackButton
                rounded={false}
                shadow={false}
                onBack={() => navigate(-1)}
                image={loveCalcBg}
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            />

            <div className="px-5 mt-2 flex flex-col gap-2">
                <BirthDetailsCard
                    user={user}
                    ayanamsha={ayanamshaFormatted}
                    latitude={latitude}
                    longitude={longitude}
                    timezoneOffset={timezoneOffset}
                    panchangData={panchangData}
                />
                <KundliPanchangDetailsCard
                    panchangData={panchangData}
                    targetDate={birthDate}
                />
            </div>

            <div className="mt-4">
                <NavamsaChartCard
                    datetime={birthDateStr}
                    latitude={latitude}
                    longitude={longitude}
                    hasCoords={hasCoords}
                />
            </div>

            <div className="mt-2">
                <PlanetaryPositionsCard
                    datetime={birthDateStr}
                    latitude={latitude}
                    longitude={longitude}
                    hasCoords={hasCoords}
                />
            </div>
        </div>
    );
}
