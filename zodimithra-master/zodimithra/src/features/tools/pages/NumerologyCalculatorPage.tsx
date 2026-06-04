import { useState, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import { useCalculateNumerologyMutation } from '@/store/tools/api/tools-api';
import type { NumerologyCalculateResponse } from '@/store/tools/api/tools-api';
import NumerologyInputForm from '../components/numerology-calculator/NumerologyInputForm';
import NumerologyResultCard from '../components/numerology-calculator/NumerologyResultCard';
import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from 'react-i18next';


export default function NumerologyCalculatorPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [calculateNumerology, { isLoading }] = useCalculateNumerologyMutation();
    const [result, setResult] = useState<NumerologyCalculateResponse['data'] | null>(null);

    const handleCalculate = async (form: { name: string; dob: string; time: string }) => {
        try {
            const res = await calculateNumerology({
                name: form.name,
                dob: form.dob,
                time: form.time,
            }).unwrap();
            setResult(res.data);
        } catch (error) {
            console.error('Numerology calculation failed:', error);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 70 }}>
            {/* <header className="flex items-center gap-3 px-5 py-4  z-50 fixed top-0 w-full z-50 bg-bg-primary" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                <button onClick={() => navigate(-1)} className=" -ml-2">
                    <ChevronLeft size={30} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary">Numerology Calculator</p>
            </header> */}

            <AppBar
                title={t('numerology.title')}
                subtitle={t('numerology.title2')}
                showBackButton={true}
                image={WellbeingBg}
                backTo="/"
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={18} className="text-[#301F17]" />
            //     </button>
            // }
            />

            <div className="flex flex-col gap-3 mt-2">
                <NumerologyInputForm onCalculate={handleCalculate} isLoading={isLoading} />

                {result && (
                    <div className="px-5 flex flex-col gap-2 mt-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <NumerologyResultCard
                            cardType="lifePath"
                            result={result.life_path}
                            numberColor="#C8912E"
                        />
                        <NumerologyResultCard
                            cardType="birthday"
                            result={result.birthday}
                            numberColor="#D49E6A"
                        />
                        <NumerologyResultCard
                            cardType="personality"
                            result={result.personality}
                            numberColor="#C8912E"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
