import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';
interface KundliMatchResultProps {
    reportData: any;
    onBack: () => void;
}

const normalizeText = (value: string) =>
    value
        .trim()
        .toLowerCase()
        .replace(/[()]/g, '')
        .replace(/[\/_,]+/g, ' ')
        .replace(/\s+/g, ' ');

const KOOTA_TITLE_KEYS: Record<string, string> = {
    varna: 'tools.kundliMatch.kootas.varna',
    vasya: 'tools.kundliMatch.kootas.vasya',
    tara: 'tools.kundliMatch.kootas.tara',
    yoni: 'tools.kundliMatch.kootas.yoni',
    'graha maitri': 'tools.kundliMatch.kootas.grahaMaitri',
    gana: 'tools.kundliMatch.kootas.gana',
    bhakoot: 'tools.kundliMatch.kootas.bhakoot',
    nadi: 'tools.kundliMatch.kootas.nadi',
};

const KOTA_CATEGORY_KEYS: Record<string, string> = {
    'spiritual compatibility': 'tools.kundliMatch.kootaCategories.spiritualCompatibility',
    'power dynamics': 'tools.kundliMatch.kootaCategories.powerDynamics',
    'birth star compatibility': 'tools.kundliMatch.kootaCategories.birthStarCompatibility',
    'sexual compatibility': 'tools.kundliMatch.kootaCategories.sexualCompatibility',
    'planetary friendship': 'tools.kundliMatch.kootaCategories.planetaryFriendship',
    'temperament compatibility': 'tools.kundliMatch.kootaCategories.temperamentCompatibility',
    'emotional harmony': 'tools.kundliMatch.kootaCategories.emotionalHarmony',
    'health and genetics': 'tools.kundliMatch.kootaCategories.healthAndGenetics',
    'health genes compatibility': 'tools.kundliMatch.kootaCategories.healthGenesCompatibility',
    'nature compatibility': 'tools.kundliMatch.kootaCategories.natureCompatibility',
    'financial prosperity': 'tools.kundliMatch.kootaCategories.financialProsperity',
};

const KOTA_STATUS_KEYS: Record<string, string> = {
    match: 'tools.kundliMatch.kootaStatuses.match',
    good: 'tools.kundliMatch.kootaStatuses.good',
    neutral: 'tools.kundliMatch.kootaStatuses.neutral',
    friend: 'tools.kundliMatch.kootaStatuses.friend',
    excellent: 'tools.kundliMatch.kootaStatuses.excellent',
    average: 'tools.kundliMatch.kootaStatuses.average',
    poor: 'tools.kundliMatch.kootaStatuses.poor',
    'no vasya (equal power)': 'tools.kundliMatch.kootaStatuses.noVasyaEqualPower',
    'full vasya one dominates': 'tools.kundliMatch.kootaStatuses.fullVasyaOneDominates',
    'friendly same sex': 'tools.kundliMatch.kootaStatuses.friendlySameSex',
    'same nature excellent': 'tools.kundliMatch.kootaStatuses.sameNatureExcellent',
    'same moon sign excellent': 'tools.kundliMatch.kootaStatuses.sameMoonSignExcellent',
    'nadi dosha present': 'tools.kundliMatch.kootaStatuses.nadiDoshaPresent',
};

const RECOMMENDATION_KEYS: Record<string, string> = {
    'very good match': 'tools.kundliMatch.recommendations.veryGoodMatch',
    'good compatibility': 'tools.kundliMatch.recommendations.goodCompatibility',
    'average compatibility': 'tools.kundliMatch.recommendations.averageCompatibility',
    'low compatibility': 'tools.kundliMatch.recommendations.lowCompatibility',
    'excellent compatibility': 'tools.kundliMatch.recommendations.excellentCompatibility',
};

function getLocalizedKey(map: Record<string, string>, value?: string) {
    if (!value) return undefined;
    return map[normalizeText(value)];
}

function localizeKootaDescription(t: (key: string, options?: any) => string, description?: string) {
    if (!description) return '';

    const parts = description.split(/\s*-\s*/).map((part) => part.trim()).filter(Boolean);
    if (parts.length === 0) return '';

    const [categoryRaw, ...rest] = parts;
    const categoryKey = getLocalizedKey(KOTA_CATEGORY_KEYS, categoryRaw);

    if (rest.length === 0) {
        return categoryKey ? t(categoryKey) : categoryRaw;
    }

    const statusRaw = rest.join(' - ');
    const statusKey = getLocalizedKey(KOTA_STATUS_KEYS, statusRaw);

    const localizedCategory = categoryKey ? t(categoryKey) : categoryRaw;
    const localizedStatus = statusKey ? t(statusKey) : statusRaw;

    return `${localizedCategory} - ${localizedStatus}`;
}

export default function KundliMatchResult({ reportData, onBack }: KundliMatchResultProps) {
    const { t } = useTranslation();
    const data = reportData?.data || {};
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const compatibilityScore = data.total_points ?? 0;
    const maxScore = data.maximum_points ?? 36;
    const percentage = data.percentage ?? 0;
    const recommendation = data.recommendation ?? "";

    const gunaKootas = data.guna_kootas ?? [];

    const circumference = 2 * Math.PI * 62; // r=62
    const dashOffset = circumference - (circumference * percentage) / 100;

    // e.g. "Very good match - Strong compatibility" -> localized recommendation label
    const recommendationText = recommendation.split('-')[0].trim();
    const recommendationKey = getLocalizedKey(RECOMMENDATION_KEYS, recommendationText);
    const { statusBarHeight, isNativeApp } = useNativeApp();

    return (
        <div className="flex flex-col min-h-screen " style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 80 }}>
            <AppBar
                title={t('tools.kundliMatch.resultTitle')}
                subtitle={t('tools.kundliMatch.title2')}
                showBackButton
                rounded={false}
                shadow={false}
                onBack={onBack}
                image={loveCalcBg}
            />
            <div className="flex flex-col px-5 pt-4 pb-10 gap-8">

                {/* Circular Progress Gauge */}
                <div className="flex flex-col items-center gap-5">
                    <div className="relative w-[140px] h-[140px] flex items-center justify-center rounded-full">
                        <svg className="absolute w-full h-full transform -rotate-90">
                            <circle cx="70" cy="70" r="62" fill="transparent" stroke="#EAE0D5" strokeWidth="9" />
                            <circle
                                cx="70" cy="70" r="62"
                                fill="transparent"
                                stroke="#D4AF37"
                                strokeWidth="9"
                                strokeDasharray={circumference}
                                strokeDashoffset={dashOffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="flex flex-col items-center z-10 pt-1">
                            <span className="text-[32px] font-serif text-text-primary leading-none">
                                {compatibilityScore}<span className="text-[18px]">/{maxScore}</span>
                            </span>
                            <span className="text-[12px] text-text-secondary mt-1">{t('tools.kundliMatch.gunaMilan')}</span>
                        </div>
                    </div>

                    {recommendationText && (
                        <span className="text-[15px] text-[#D4AF37] capitalize">
                            {recommendationKey ? t(recommendationKey) : recommendationText} ✨
                        </span>
                    )}
                </div>

                {/* Guna Milan Breakdown */}
                {gunaKootas.length > 0 && (
                    <div className="w-full">
                        <h3 className="text-md font-light font-serif text-text-primary mb-4">{t('tools.kundliMatch.breakdownTitle')}</h3>
                        <div className="flex flex-col gap-3.5">
                            {gunaKootas.map((koot: any) => {
                                const fillPct = koot.maximum_points > 0 ? (koot.points / koot.maximum_points) * 100 : 0;
                                const localizedTitleKey = getLocalizedKey(KOOTA_TITLE_KEYS, koot.name);
                                const localizedDescription = localizeKootaDescription(t, koot.description);
                                return (
                                    <div key={koot.id} className="bg-white rounded-[14px] p-4 shadow-sm">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-[14px] font-serif text-text-primary">
                                                {localizedTitleKey ? t(localizedTitleKey) : koot.name}
                                            </span>
                                            <span className="text-[15px] font-semibold text-[#D4AF37]">
                                                {koot.points}/{koot.maximum_points}
                                            </span>
                                        </div>
                                        {localizedDescription && (
                                            <p className="text-[13.5px] text-text-secondary mb-3">
                                                {localizedDescription}
                                            </p>
                                        )}
                                        <div className="w-full h-1.5 bg-[#F0E5D5] rounded-full">
                                            <div
                                                className="h-full bg-[#D4AF37] rounded-full transition-all duration-700"
                                                style={{ width: `${fillPct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
