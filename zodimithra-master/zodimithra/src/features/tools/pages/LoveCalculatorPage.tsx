import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Infinity as InfinityIcon, Search } from 'lucide-react';
import LovePartnerCard from '../components/love-calculator/LovePartnerCard';
import LoveMatchResult from '../components/love-calculator/LoveMatchResult';
import { useLoveCalculatorMutation } from '@/store/tools/api/tools-api';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';
import infinityIcon from '@/assets/love-calculator/infinity.png';
interface LovePartnerData {
    name: string;
    gender: 'male' | 'female' | '';
}

export default function LoveCalculatorPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [partner1, setPartner1] = useState<LovePartnerData>({ name: '', gender: 'male' });
    const [partner2, setPartner2] = useState<LovePartnerData>({ name: '', gender: 'female' });

    const [resultScore, setResultScore] = useState<number | null>(null);
    const [breakdown, setBreakdown] = useState<{ title: string; value: number }[]>([]);
    const [matchLabel, setMatchLabel] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [loveCalculator] = useLoveCalculatorMutation();

    const handleCalculate = async () => {
        if (!partner1.name || !partner2.name) return;

        setIsLoading(true);
        try {
            const result = await loveCalculator({
                partner1_name: partner1.name,
                partner1_gender: partner1.gender,
                partner2_name: partner2.name,
                partner2_gender: partner2.gender,
            }).unwrap();
            setResultScore(result.percentage);
            setBreakdown(result.breakdown);
            setMatchLabel(result.label);
        } catch (error) {
            console.error('Error calculating love compatibility:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (resultScore !== null) {
        return <LoveMatchResult score={resultScore} breakdown={breakdown} label={matchLabel} onBack={() => setResultScore(null)} />;
    }

    return (
        <div
            className="flex flex-col min-h-screen pb-10"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 60 : 80,
                background: 'linear-gradient(180deg, #FFEEDE 0%, #FFF3E0 50%, #DEEBFF 100%)',
            }}
        >
            <AppBar
                title={t('tools.loveCalculator.title')}
                subtitle={t('tools.loveCalculator.subtitle')}
                showBackButton
                rounded={false}
                shadow={false}
                onBack={() => navigate(-1)}
                image={loveCalcBg}
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"

            />

            <div className="px-3 flex flex-col gap-4 relative">
                <LovePartnerCard
                    title={t('tools.loveCalculator.partner1')}
                    data={partner1}
                    onChange={setPartner1}
                />

                {/* Central Connect Icon */}
                <div className="flex justify-center items-center">
                    <div className="w-10 h-10 rounded-full bg-[#2A0B07] flex items-center justify-center text-white shadow-sm transition-transform active:scale-95">
                        {/* <InfinityIcon size={20} strokeWidth={2} className="text-[#EBB863]" /> */}
                        <img src={infinityIcon} alt="Infinity" className="w-[14px] h-[28px]" />
                    </div>
                </div>

                <LovePartnerCard
                    title={t('tools.loveCalculator.partner2')}
                    data={partner2}
                    onChange={setPartner2}
                />

                <button
                    onClick={handleCalculate}
                    disabled={isLoading || !partner1.name || !partner2.name}
                    className=" w-full h-[52px]  rounded-[20px] bg-[#2A0B07] text-white font-[700] text-sm shadow-lg tracking-wider flex items-center justify-center "
                >
                    {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        t('tools.loveCalculator.generate')
                    )}
                </button>
            </div>
        </div>
    );
}
