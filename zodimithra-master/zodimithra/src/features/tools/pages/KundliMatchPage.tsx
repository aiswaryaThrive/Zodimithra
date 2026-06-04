import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Infinity as InfinityIcon, Search } from 'lucide-react';
import { useGetVedikaKundliMatchMutation } from '@/store/tools/api/tools-api';
import KundliMatchResult from '../components/kundli-match/KundliMatchResult';
import PartnerInputCard from '../components/kundli-match/PartnerInputCard';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/love-calculator/lovecalculatorback.png";

function getBrowserTimezone(): string {
    const offsetMin = new Date().getTimezoneOffset(); // e.g. -330 for IST
    const sign = offsetMin <= 0 ? '+' : '-';
    const abs = Math.abs(offsetMin);
    const hh = String(Math.floor(abs / 60)).padStart(2, '0');
    const mm = String(abs % 60).padStart(2, '0');
    return `${sign}${hh}:${mm}`;
}

export default function KundliMatchPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [getVedikaKundliMatch, { isLoading }] = useGetVedikaKundliMatchMutation();

    const [partner1, setPartner1] = useState({
        name: '',
        gender: 'male' as 'male' | 'female' | '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
    });

    const [partner2, setPartner2] = useState({
        name: '',
        gender: 'female' as 'male' | 'female' | '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
    });

    const [resultData, setResultData] = useState<any>(null);
    const [errorMsg, setErrorMsg] = useState('');
    const [submitted, setSubmitted] = useState(false);

    type PartnerState = typeof partner1;
    type FieldErrors = { name?: string; gender?: string; date?: string; time?: string; location?: string };

    const validate = (partner: PartnerState): FieldErrors => {
        const errs: FieldErrors = {};
        if (!partner.name.trim()) errs.name = t('tools.kundliMatch.validation.nameRequired');
        if (!partner.gender) errs.gender = t('tools.kundliMatch.validation.genderRequired');
        if (!partner.date) errs.date = t('tools.kundliMatch.validation.dateRequired');
        if (!partner.time) errs.time = t('tools.kundliMatch.validation.timeRequired');
        if (!partner.locationCoords) errs.location = partner.locationDisplay
            ? t('tools.kundliMatch.validation.locationSuggestionRequired')
            : t('tools.kundliMatch.validation.locationRequired');
        return errs;
    };

    const errors1 = submitted ? validate(partner1) : {};
    const errors2 = submitted ? validate(partner2) : {};

    const isFormComplete =
        !!partner1.name.trim() && !!partner1.gender && !!partner1.date && !!partner1.time && !!partner1.locationCoords &&
        !!partner2.name.trim() && !!partner2.gender && !!partner2.date && !!partner2.time && !!partner2.locationCoords;

    const handleMatch = async () => {
        setSubmitted(true);
        const errs1 = validate(partner1);
        const errs2 = validate(partner2);
        if (Object.keys(errs1).length > 0 || Object.keys(errs2).length > 0) return;

        try {
            setErrorMsg('');
            const [lat1, lon1] = partner1.locationCoords.split(',').map(Number);
            const [lat2, lon2] = partner2.locationCoords.split(',').map(Number);
            const timezone = getBrowserTimezone();

            const res = await getVedikaKundliMatch({
                male: {
                    datetime: `${partner1.date}T${partner1.time}:00`,
                    latitude: lat1,
                    longitude: lon1,
                    timezone,
                    gender: partner1.gender,
                },
                female: {
                    datetime: `${partner2.date}T${partner2.time}:00`,
                    latitude: lat2,
                    longitude: lon2,
                    timezone,
                    gender: partner2.gender,
                },
            }).unwrap();

            setResultData(res);
        } catch (error: any) {
            console.error("Match Error:", error);
            setErrorMsg(error?.data?.message || t('tools.kundliMatch.error'));
        }
    };

    if (resultData) {
        return <KundliMatchResult reportData={resultData} onBack={() => setResultData(null)} />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10 relative" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
            {/* <header className="flex items-center gap-3 px-5 py-4 z-50  top-0 bg-bg-primary fixed w-full " style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                <button onClick={() => navigate(-1)} className="p-1">
                    <ChevronLeft size={30} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary">{t('tools.kundliMatch.title')}</p>
            </header> */}

            <AppBar
                title={t('tools.kundliMatch.title')}
                subtitle={t('tools.kundliMatch.title2')}
                showBackButton={true}
                image={CalendarBg}
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            // backTo="/"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={18} className="text-[#301F17]" />
            //     </button>
            // }
            />

            <div className="px-5 mt-2 flex flex-col gap-4 relative">

                {/* Error Banner */}
                {errorMsg && (
                    <div className="bg-red-50 text-red-500 text-sm p-3 rounded-xl border border-red-200 relative z-30">
                        {errorMsg}
                    </div>
                )}

                <PartnerInputCard
                    title={t('tools.kundliMatch.partner1')}
                    data={partner1}
                    onChange={setPartner1}
                    errors={errors1}
                />

                {/* Separator / Infinity Submit Button */}
                <div className="flex justify-center items-center">
                    <button
                        disabled={isLoading}
                        className={`w-10 h-10 rounded-full bg-[#2A0B07] flex items-center justify-center text-white shadow-sm transition-transform active:scale-95 disabled:opacity-80 ${isLoading ? 'animate-spin' : ''}`}
                    >
                        <InfinityIcon size={20} strokeWidth={2} className="text-[#EBB863]" />
                    </button>
                </div>

                <PartnerInputCard
                    title={t('tools.kundliMatch.partner2')}
                    data={partner2}
                    onChange={setPartner2}
                    errors={errors2}
                />

                <button
                    onClick={handleMatch}
                    disabled={isLoading || !isFormComplete}
                    className={`mt-6 w-full h-[52px]  rounded-xl bg-[#2A0B07] text-white font-medium text-xs shadow-lg tracking-wider flex items-center justify-center transition-all active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none`}
                >
                    {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        t('tools.kundliMatch.generate')
                    )}
                </button>


            </div>
        </div>
    );
}
