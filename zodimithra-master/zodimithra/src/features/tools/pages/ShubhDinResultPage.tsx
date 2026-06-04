import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Moon, Sparkles, Sun } from 'lucide-react';
import type { ShubhDinDate } from '@/types/tools/shubh-din-types';
import { useNativeApp } from '@/context/NativeAppContext';
import starIcon from '@/assets/tools/occasions/staricon.png';
import starNotIcon from '@/assets/tools/occasions/starnot.png';
import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from 'react-i18next';

const OCCASIONS = [
    { key: 'grihaPravesh', apiLabel: 'Griha Pravesh' },
    { key: 'bhoomiPujan', apiLabel: 'Bhoomi Pujan' },
    { key: 'propertyPurchase', apiLabel: 'Property Purchase' },
    { key: 'renovationStart', apiLabel: 'Renovation Start' },
    { key: 'vehiclePurchase', apiLabel: 'Vehicle Purchase' },
    { key: 'goldJewelry', apiLabel: 'Gold & Jewelry' },
    { key: 'investmentTrading', apiLabel: 'Investment & Trading' },
    { key: 'shopOfficeInauguration', apiLabel: 'Shop/Office Inauguration' },
    { key: 'newVentureStart', apiLabel: 'New Venture Start' },
    { key: 'firstSalaryDealing', apiLabel: 'First Salary/Dealing' },
    { key: 'vivahWedding', apiLabel: 'Vivah (Wedding)' },
    { key: 'engagement', apiLabel: 'Engagement' },
    { key: 'namkaran', apiLabel: 'Namkaran' },
    { key: 'vidyarambh', apiLabel: 'Vidyarambh' },
] as const;

const PANCHANG_LABELS: Record<string, Record<string, Record<string, string>>> = {
    en: {
        tithi: {
            Dwitiya: 'Dwitiya',
            Tritiya: 'Tritiya',
            Panchami: 'Panchami',
            Ekadashi: 'Ekadashi',
        },
        nakshatra: {
            Rohini: 'Rohini',
            Pushya: 'Pushya',
            Hasta: 'Hasta',
            Anuradha: 'Anuradha',
        },
    },
    hi: {
        tithi: {
            Dwitiya: 'द्वितीया',
            Tritiya: 'तृतीया',
            Panchami: 'पंचमी',
            Ekadashi: 'एकादशी',
        },
        nakshatra: {
            Rohini: 'रोहिणी',
            Pushya: 'पुष्य',
            Hasta: 'हस्त',
            Anuradha: 'अनुराधा',
        },
    },
    te: {
        tithi: {
            Dwitiya: 'ద్వితీయ',
            Tritiya: 'తృతీయ',
            Panchami: 'పంచమి',
            Ekadashi: 'ఏకాదశి',
        },
        nakshatra: {
            Rohini: 'రోహిణి',
            Pushya: 'పుష్య',
            Hasta: 'హస్త',
            Anuradha: 'అనురాధ',
        },
    },
    ta: {
        tithi: {
            Dwitiya: 'த்விதியை',
            Tritiya: 'திருதியை',
            Panchami: 'பஞ்சமி',
            Ekadashi: 'ஏகாதசி',
        },
        nakshatra: {
            Rohini: 'ரோஹிணி',
            Pushya: 'புஷ்யம்',
            Hasta: 'ஹஸ்தம்',
            Anuradha: 'அனுராதா',
        },
    },
    gu: {
        tithi: {
            Dwitiya: 'દ્વિતીયા',
            Tritiya: 'તૃતીયા',
            Panchami: 'પંચમી',
            Ekadashi: 'એકાદશી',
        },
        nakshatra: {
            Rohini: 'રોહિણી',
            Pushya: 'પુષ્ય',
            Hasta: 'હસ્ત',
            Anuradha: 'અનુરાધા',
        },
    },
    ml: {
        tithi: {
            Dwitiya: 'ദ്വിതീയ',
            Tritiya: 'തൃതീയ',
            Panchami: 'പഞ്ചമി',
            Ekadashi: 'ഏകാദശി',
        },
        nakshatra: {
            Rohini: 'രോഹിണി',
            Pushya: 'പുഷ്യ',
            Hasta: 'ഹസ്തം',
            Anuradha: 'അനുരാധ',
        },
    },
    bn: {
        tithi: {
            Dwitiya: 'দ্বিতীয়া',
            Tritiya: 'তৃতীয়া',
            Panchami: 'পঞ্চমী',
            Ekadashi: 'একাদশী',
        },
        nakshatra: {
            Rohini: 'রোহিণী',
            Pushya: 'পুষ্যা',
            Hasta: 'হস্ত',
            Anuradha: 'অনুরাধা',
        },
    },
};

function localizePanchangValue(type: 'tithi' | 'nakshatra', value: string, locale: string) {
    const language = (locale || 'en').split('-')[0];
    return PANCHANG_LABELS[language]?.[type]?.[value] ?? value;
}

function getOccasionLabel(occasion: string, t: (key: string, options?: { [key: string]: string }) => string) {
    const match = OCCASIONS.find((item) => item.apiLabel === occasion || item.key === occasion);
    return match ? t(`calendar.shubhDin.occasions.${match.key}`) : occasion;
}

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <img
                    key={i}
                    src={i < count ? starIcon : starNotIcon}
                    alt="star"
                    className="w-3.5 h-3.5 object-contain"
                />
            ))}
        </div>
    );
}

function DateCard({ entry, locale }: { entry: ShubhDinDate; locale: string }) {
    const [year, month, day] = entry.date.split('-');
    const date = new Date(`${year}-${month}-${day}`);
    const monthName = date.toLocaleString(locale || 'en-US', { month: 'long' });
    const weekday = date.toLocaleString(locale || 'en-US', { weekday: 'long' });
    const tithi = localizePanchangValue('tithi', entry.tithi, locale);
    const nakshatra = localizePanchangValue('nakshatra', entry.nakshatra, locale);

    return (
        <div className="bg-white rounded-[16px] border border-[rgba(224,217,209,0.6)] overflow-hidden flex shadow-md">
            <div className="w-[90px] shrink-0 bg-[rgba(104,63,39,0.1)] flex flex-col items-center justify-center py-4 gap-0.5">
                <span className="text-[#683F27] text-[24px] font-extrabold  leading-8">{day}</span>
                <span className="text-[#956D50] text-[12px] leading-4">{monthName}</span>
                <span className="text-[#956D50] text-[12px] leading-4">{year}</span>
            </div>
            <div className="flex-1 px-4 py-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <span className="text-[#2C1911] text-[16px] font-bold leading-6">{weekday}</span>
                    <StarRating count={entry.stars} />
                </div>
                <div className="flex gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5">
                        <Moon strokeWidth={4} size={12} className="text-[#683F27]/50 shrink-0" />
                        <span className="text-[#956D50] text-[12px] leading-4">{tithi}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Sparkles strokeWidth={4} size={12} className="text-[#683F27]/50 shrink-0" />
                        <span className="text-[#956D50] text-[12px] leading-4">{nakshatra}</span>
                    </div>
                </div>
                <div className="flex items-center gap-1.5">
                    <Sun strokeWidth={4} size={12} className="text-[#683F27]/50 shrink-0" />
                    <span className="text-[rgba(44,25,17,0.8)] text-[12px] font-medium leading-4">
                        {entry.muhurat}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function ShubhDinResultPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t, i18n } = useTranslation();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const { state } = useLocation();
    const occasion: string = state?.occasion ?? '';
    const dates: ShubhDinDate[] = state?.dates ?? [];
    const locale = i18n.resolvedLanguage || i18n.language || 'en-US';
    const localizedOccasion = occasion ? getOccasionLabel(occasion, t) : '';

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight : 0 }}>
            {/* Gradient header */}
            {/* <div
                className="px-4 pt-10 pb-6 flex flex-col gap-3 sticky top-0 z-20"
                style={{ background: 'linear-gradient(159.59deg, #683F27 0%, rgba(104,63,39,0.8) 100%)' }}
            >
                <button onClick={() => navigate(-1)} className="flex items-center gap-1 opacity-80 w-fit">
                    <ChevronLeft size={20} className="text-[#F8F5F1]" />
                    <span className="text-[#F8F5F1] text-[14px]">Back</span>
                </button>
                <div className="flex items-center gap-3">
                    <CalendarDays size={26} className="text-[#F8F5F1]" />
                    <h1 className="text-[#F8F5F1] text-[24px] font-extrabold font-serif leading-8">
                        Shubh Din Finder
                    </h1>
                </div>
                <p className="text-[#F8F5F1] opacity-80 text-[14px] leading-5">
                    {occasion ? `Auspicious dates for ${occasion}` : 'Auspicious dates'}
                </p>
            </div> */}

            <AppBar
                title={t('calendar.shubhDin.title')}
                subtitle={localizedOccasion
                    ? t('calendar.shubhDin.resultSubtitle', { occasion: localizedOccasion })
                    : t('calendar.shubhDin.resultSubtitleFallback')}
                showBackButton={true}
                image={WellbeingBg}
                backTo="/"
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={15} className="text-[#301F17]" />
            //     </button>
            // }
            />

            {/* Results */}
            <div className="px-5 pt-18 flex flex-col gap-3 relative z-23">
                {dates.length === 0 ? (
                    <p className="text-center text-[#956D50] text-[14px] mt-10 px-6">
                        {t('calendar.shubhDin.noAuspiciousDatesFound')}
                    </p>
                ) : (
                    dates.map((entry, i) => <DateCard key={i} entry={entry} locale={locale} />)
                )}

                {/* {dates.length > 0 && (
                    <div className="bg-[rgba(230,222,214,0.4)] border border-[#E6DED6] rounded-[16px] p-4 flex gap-3 items-start mt-1">
                        <Info size={20} className="text-[#956D50] shrink-0 mt-0.5" />
                        <Sparkles size={20} className="text-[#683F27] shrink-0 mt-0.5" />
                        <p className="text-[#956D50] text-[14px] leading-5">
                            These dates are calculated based on Panchang, Tithi, Nakshatra, and Yoga. For
                            personalized muhurat based on your kundli, consult an astrologer.
                        </p>
                    </div>
                )} */}
            </div>
        </div>
    );
}
