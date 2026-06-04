import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import type { BabyName } from '@/types/tools/baby-names-types';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from "react-i18next";
import { toWesternSign } from '@/utils/zodiac-mapping';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/profile/profilepage.png";

export default function BabyNamesResultPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { state } = useLocation();
    const names: BabyName[] = state?.names ?? [];
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const pickLocalizedValue = (item: BabyName, key: 'name' | 'meaning' | 'nakshatra' | 'rashi') => {
        const localized = item.localized?.[key];
        const camel = item[`${key}Localized` as keyof BabyName];
        const snake = (item as any)[`${key}_localized`];
        const snakeAlt = (item as any)[`localized_${key}`];
        return (camel ?? snake ?? snakeAlt ?? localized ?? item[key]) as string;
    };

    const getLocalizedName = (item: BabyName) => pickLocalizedValue(item, 'name');

    const getLocalizedMeaning = (item: BabyName) => pickLocalizedValue(item, 'meaning');

    const getLocalizedNakshatra = (item: BabyName) => pickLocalizedValue(item, 'nakshatra');

    const getLocalizedRashi = (item: BabyName) => {
        const value = pickLocalizedValue(item, 'rashi');
        const westernSign = toWesternSign(value);
        return t(`zodiac.${westernSign}`, { defaultValue: value });
    };


    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
            <AppBar
                title={t('tools.babyNameFinder.title')}
                subtitle={t('tools.babyNameFinder.title2')}
                showBackButton={true}
                image={CalendarBg}
            // backTo="/"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={18} className="text-[#301F17]" />
            //     </button>
            // }
            />

            <div className="px-5 mt-4 flex flex-col gap-4">
                {/* Banner */}
                <div
                    className="w-full p-4 flex flex-col gap-1 overflow-hidden"
                    style={{
                        maxWidth: 374,
                        height: 100,
                        borderRadius: 16,
                        backgroundImage:
                            'linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0)), linear-gradient(135deg, #DDAB2C 0%, #E0C685 50%, #DDAB2C 100%)',
                    }}
                >
                    <div className="flex items-start gap-2">
                        <Sparkles strokeWidth={3} size={20} className="text-[#362F2B] mt-0.5 shrink-0" />
                        <p className="text-[#362F2B] font-normal text-[16px] leading-7 ">{t("tools.babyNamesResultPage.suggestedNames")}</p>
                    </div>
                    <p className="text-[#362F2BCC] text-[12px] leading-[16px] font-normal">{t("tools.babyNamesResultPage.description")}</p>
                </div>

                {/* Name Cards */}
                <div className="flex flex-col gap-3">
                    {names.map((item, i) => (
                        <div key={i} className="bg-white px-5 py-4 flex items-start justify-between" style={{ borderRadius: 16 }}>
                            <div>
                                <p className=" text-[15px] leading-7 font-normal text-text-primary">{getLocalizedName(item)}</p>
                                <p className="text-[11px] leading-4 font-normal text-[#757575] mt-0.5">
                                    {getLocalizedMeaning(item)}
                                </p>
                                <p className="text-[10px] leading-[15px] font-normal text-[#757575] mt-1">
                                    {t("tools.babyNamesResultPage.nakshatraLabel")} <span className="text-[10px] leading-[15px] font-normal text-[#1A1A1A]">
                                        {getLocalizedNakshatra(item)}
                                    </span>
                                </p>
                            </div>
                            <span className="mt-1 px-3 py-1 rounded-full text-[12px] font-bold bg-[#DDAB2C26] text-[#DDAB2C] shrink-0">
                                {getLocalizedRashi(item)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
