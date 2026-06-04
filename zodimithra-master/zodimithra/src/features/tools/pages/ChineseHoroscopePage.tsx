import { useState, useEffect } from 'react';
import HoroscopeHeader from '../components/chinese-horoscope/HoroscopeHeader';
import HoroscopeInput from '../components/chinese-horoscope/HoroscopeInput';
import ZodiacCircle from '../components/chinese-horoscope/ZodiacCircle';
import ZodiacResult from '../components/chinese-horoscope/ZodiacResult';
import { getZodiacByYear, type ChineseZodiac } from '../components/chinese-horoscope/chineseHoroscopeData';
import { useNativeApp } from '@/context/NativeAppContext';

export default function ChineseHoroscopePage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [selectedZodiac, setSelectedZodiac] = useState<ChineseZodiac | null>(null);
    const { statusBarHeight } = useNativeApp();

    const handleCheckYear = (year: number) => {
        const result = getZodiacByYear(year);
        if (result) {
            setSelectedZodiac(result);
        }
    };

    return (
        <div className="flex flex-col pb-8 bg-[#F5ECE4] min-h-screen" style={{ paddingTop: statusBarHeight }}>
            <HoroscopeHeader />

            <div className="px-5 mt-4 flex flex-col">
                <HoroscopeInput onCheck={handleCheckYear} />

                {/* Always show the wheel, it handles null correctly to look like empty default */}
                <ZodiacCircle selectedId={selectedZodiac?.id ?? null} />

                {/* Only render results if user entered a year */}
                {selectedZodiac && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <ZodiacResult zodiac={selectedZodiac} />
                    </div>
                )}
            </div>
        </div>
    );
}
