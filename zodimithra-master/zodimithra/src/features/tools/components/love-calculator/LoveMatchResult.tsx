import { useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import LoveBreakdownItem from './LoveBreakdownItem';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import loveBg from '@/assets/love-calculator/love.jpg';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';

interface LoveMatchResultProps {
    score: number;
    onBack: () => void;
    breakdown?: { title: string; value: number; labelKey?: string }[];
    label?: string;
}

const LOVE_BREAKDOWN_LABEL_KEYS: Record<string, string> = {
    'spiritual compatibility': 'tools.loveCalculator.breakdown.spiritualCompatibility',
    'mutual attraction': 'tools.loveCalculator.breakdown.mutualAttraction',
    'birth star compatibility': 'tools.loveCalculator.breakdown.birthStarCompatibility',
    'physical compatibility': 'tools.loveCalculator.breakdown.physicalCompatibility',
    'mental compatibility': 'tools.loveCalculator.breakdown.mentalCompatibility',
    'temperament match': 'tools.loveCalculator.breakdown.temperamentMatch',
    'love & health': 'tools.loveCalculator.breakdown.loveAndHealth',
    'love and health': 'tools.loveCalculator.breakdown.loveAndHealth',
    'health & genes': 'tools.loveCalculator.breakdown.healthAndGenes',
};

const LOVE_LABEL_KEYS: Record<string, string> = {
    'very good match ✨': 'tools.loveCalculator.defaultLabel',
    'very good match': 'tools.loveCalculator.defaultLabel',
};

const normalizeText = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');

const getLocalizedLoveLabelKey = (label: string) => LOVE_LABEL_KEYS[normalizeText(label)];

const getLocalizedBreakdownLabelKey = (title: string) => LOVE_BREAKDOWN_LABEL_KEYS[normalizeText(title)];

export default function LoveMatchResult({ score, onBack, breakdown: customBreakdown, label }: LoveMatchResultProps) {
    const { t } = useTranslation();
    // Default breakdown if none provided
    const breakdown = customBreakdown || [
        { title: 'Spiritual compatibility', labelKey: 'tools.loveCalculator.breakdown.spiritualCompatibility', value: 100 },
        { title: 'Mutual attraction', labelKey: 'tools.loveCalculator.breakdown.mutualAttraction', value: 100 },
        { title: 'Birth star compatibility', labelKey: 'tools.loveCalculator.breakdown.birthStarCompatibility', value: 100 },
        { title: 'Physical compatibility', labelKey: 'tools.loveCalculator.breakdown.physicalCompatibility', value: 70 },
        { title: 'Mental compatibility', labelKey: 'tools.loveCalculator.breakdown.mentalCompatibility', value: 100 },
        { title: 'Temperament match', labelKey: 'tools.loveCalculator.breakdown.temperamentMatch', value: 80 },
        { title: 'Love & health', labelKey: 'tools.loveCalculator.breakdown.loveAndHealth', value: 80 },
    ];
    const localizedBreakdown = breakdown.map((item) => ({
        ...item,
        labelKey: item.labelKey || getLocalizedBreakdownLabelKey(item.title),
    }));
    const localizedLabelKey = label ? getLocalizedLoveLabelKey(label) : undefined;

    useEffect(() => { window.scrollTo(0, 0); }, []);
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (circumference * score) / 100;
    const { isNativeApp, statusBarHeight } = useNativeApp()

    return (
        <div className="flex flex-col min-h-screen  pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
           
  <AppBar
                title={t('tools.loveCalculator.title')}
                subtitle={t('tools.loveCalculator.subtitle')}
                showBackButton
                rounded={false}
                shadow={false}
                onBack={onBack}
                image={loveCalcBg}
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"

            />
            <div className="flex flex-col items-center px-5 pt-8 relative">
                {/* LOVE background watermark */}
                <img
                    src={loveBg}
                    alt=""
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0  w-full opacity-10 pointer-events-none select-none"
                />

                {/* Visual Score Ring */}
                <div className="flex flex-col items-center gap-5 mb-10 relative z-10">
                    <div className="relative w-[140px] h-[140px] flex items-center justify-center rounded-full">
                        <svg className="absolute w-full h-full transform -rotate-90">
                            <circle cx="70" cy="70" r={radius} fill="transparent" stroke="#EAE0D5" strokeWidth="9" />
                            <circle
                                cx="70" cy="70" r={radius}
                                fill="transparent"
                                stroke="#6B1C10"
                                strokeWidth="9"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="flex flex-col items-center z-10 pt-1">
                            <span className="text-[30px]  font-[400] text-text-primary leading-none">
                                {score}<span className="text-[30px]">%</span>
                            </span>
                            {/* <span className="text-[12px] text-text-secondary mt-1">{t('tools.loveCalculator.compatibility')}</span> */}
                        </div>
                    </div>

                    <span className="text-[14px] font-medium text-[#6B1C10] capitalize tracking-wide">
                        {localizedLabelKey ? t(localizedLabelKey) : (label || t('tools.loveCalculator.defaultLabel'))}
                    </span>
                </div>

                {/* love breakdown labels */}
                <div className="w-full flex flex-col gap-2">
                    <h3 className="text-[18px] font-[400] text-text-primary ">{t('tools.loveCalculator.breakdownTitle')}</h3>
                    {localizedBreakdown.map((item, idx) => (
                        <LoveBreakdownItem key={idx} label={item.title} labelKey={item.labelKey} percentage={item.value} />
                    ))}
                </div>
            </div>
        </div>
    );
}
