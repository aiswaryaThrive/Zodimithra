import { useTranslation } from 'react-i18next';

export default function NumerologyStats() {
    const { t } = useTranslation();
    const stats = [
        { label: t('numerology.stats.happyClients'), value: '10K+' },
        { label: t('numerology.stats.numerologists'), value: '50+' },
        { label: t('numerology.stats.avgRating'), value: '4.8★' },
    ];

    return (
        <div className="flex justify-between items-center gap-2.5 mb-6">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="flex-1 h-[65px] flex flex-col items-center justify-center rounded-[12px] bg-[linear-gradient(90deg,rgba(107,28,16,0.8)_0%,#6B1C10_50%,rgba(107,28,16,0.8)_100%)] shadow-lg"
                >
                    <span className="text-[20px] font-serif font-bold text-[#D1A45C] leading-[28px]">
                        {stat.value}
                    </span>
                    <span className="text-[10px] text-[#ECECEC] font-sans font-normal text-center px-1 leading-[15px]">
                        {stat.label}
                    </span>
                </div>
            ))}
        </div>
    );
}
