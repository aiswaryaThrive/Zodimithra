import { useTranslation } from 'react-i18next';
import type { NumerologyNumberResult } from '@/store/tools/api/tools-api';

type NumerologyCardType = 'lifePath' | 'birthday' | 'personality';

interface NumerologyResultCardProps {
    cardType: NumerologyCardType;
    result: NumerologyNumberResult;
    numberColor?: string;
}

export default function NumerologyResultCard({
    cardType,
    result,
    numberColor = '#C8912E',
}: NumerologyResultCardProps) {
    const { t } = useTranslation();

    return (
        <div className="bg-white rounded-xl  px-5 py-5 shadow-lg">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-medium text-[#1A1A1A] font-sans leading-snug">
                    {t(`numerology.cards.${cardType}.title`)}
                </h3>
                <span
                    className="text-[30px] font-sans  font-medium leading-none shrink-0"
                    style={{ color: numberColor }}
                >
                    {result.number}
                </span>
            </div>
            <p className="mt-2 text-[13px] text-[#8A7A6F] leading-[1.6]">
                {t(`numerology.cards.${cardType}.description`, {
                    defaultValue: result.description,
                })}
            </p>
        </div>
    );
}
