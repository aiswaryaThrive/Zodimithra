import { Hash, Flower2 } from 'lucide-react';
import type { ChineseZodiac } from './chineseHoroscopeData';

interface ZodiacResultProps {
    zodiac: ChineseZodiac;
}

export default function ZodiacResult({ zodiac }: ZodiacResultProps) {
    return (
        <div className="flex flex-col gap-4">

            {/* Personality Card */}
            <div className="bg-[#f9f5f0] rounded-[24px] p-6 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col items-center justify-center text-center">
                <img src={zodiac.image} alt={zodiac.sign} className="w-[64px] h-[64px] object-contain mb-2 drop-shadow-sm" />
                <p className="text-[15px] font-medium text-text-primary mb-4">{zodiac.sign}</p>

                <p className="text-[17px] font-semibold text-[#0DC846] mb-2 tracking-wide">Personality</p>
                <p className="text-[15px] text-text-primary font-medium tracking-wide leading-relaxed">
                    {zodiac.personality}
                </p>
            </div>

            {/* Lucky Metrics row */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f9f5f0] rounded-[24px] p-6 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col items-center justify-center text-center">
                    <Hash size={32} className="text-[#847062] mb-3 stroke-[1.5]" />
                    <p className="text-[15px] font-medium text-text-primary mb-1.5">Lucky Numbers</p>
                    <p className="text-[13px] text-[#A29489] tracking-wide font-normal">{zodiac.luckyNumbers}</p>
                </div>

                <div className="bg-[#f9f5f0] rounded-[24px] p-6 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col items-center justify-center text-center">
                    <Flower2 size={32} className="text-[#847062] mb-3 stroke-[1.5]" />
                    <p className="text-[15px] font-medium text-text-primary mb-1.5">Lucky Flower</p>
                    <p className="text-[13px] text-[#A29489] tracking-wide font-normal">{zodiac.luckyFlower}</p>
                </div>
            </div>

        </div>
    );
}
