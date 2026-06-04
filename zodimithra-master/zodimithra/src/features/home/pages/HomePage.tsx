import { useState, useEffect } from 'react';
import type { HoroscopePeriod } from '@/types/home/horoscope-types';
import DailyMantras from '../components/DailyMantras';
import ConsultAstrologer from '../components/ConsultAstrologer';
import ServicesGrid from '../components/ServicesGrid';
import AstroVlog from '../components/AstroVlog';
import DailyHoroscope from '../components/DailyHoroscope';
import { useNativeApp } from '@/context/NativeAppContext';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { useGetFamilyMembersQuery } from '@/store/family/api/family-api';
import CosmicEnergy from '../components/CosmicEnergy';
import Header from '../components/Header';
import LuckyInfo from '../components/LuckyInfo';

function getZodiacSign(dateString: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';
    return '';
}

export default function HomePage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [activePeriod, setActivePeriod] = useState<HoroscopePeriod>('daily');
    const [activeMemberId, setActiveMemberId] = useState<number | 'me'>('me');
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const user = useSelector((state: RootState) => state.auth.user);
    const { data: familyMembersData } = useGetFamilyMembersQuery();

    const selectedZodiacSign = activeMemberId === 'me'
        ? (user?.zodiac_sign || (user?.date_of_birth ? getZodiacSign(user.date_of_birth) : ''))
        : (familyMembersData?.data?.[activeMemberId as number]?.zodiac_sign ||
            (familyMembersData?.data?.[activeMemberId as number]?.date_of_birth ? getZodiacSign(familyMembersData.data[activeMemberId as number].date_of_birth) : ''));

    const selectedMember = activeMemberId === 'me'
        ? user
        : (familyMembersData?.data?.[activeMemberId as number]);

    useEffect(() => {
        if (!isNativeApp) return;
        (window).ReactNativeWebView?.postMessage(JSON.stringify({ type: 'request_location' }));
    }, [isNativeApp]);

    return (
        <div className="min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 160 : 200 }}>
            <Header
                activePeriod={activePeriod}
                onPeriodChange={setActivePeriod}
                activeMemberId={activeMemberId}
                onMemberChange={setActiveMemberId}
            />

            <div className="px-4 pb-10 flex flex-col -mt-4">
                <DailyHoroscope activePeriod={activePeriod} onPeriodChange={setActivePeriod} zodiacSign={selectedZodiacSign} />
                <CosmicEnergy zodiacSign={selectedZodiacSign} memberData={selectedMember} isUser={activeMemberId === 'me'} />
                <LuckyInfo zodiacSign={selectedZodiacSign} memberData={selectedMember} />
                <DailyMantras />
                <ConsultAstrologer />
                <ServicesGrid />
                <AstroVlog />
                {/* <PremiumBanner /> */}
            </div>
        </div>
    );
}
