import { useTranslation } from 'react-i18next';

export default function NumerologyBanner() {
    const { t } = useTranslation();
    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-[#3C2116] via-[#683F27] to-[#C7A88A] rounded-[24px] p-8 mb-4.5 text-white shadow-lg min-h-[180px] flex flex-col justify-end">
            {/* Background Pattern */}
            <div className="absolute right-[30px] top-[-12px] pl-6 pr-4 pb-3 rounded-b-2xl bg-zinc-400 right-0 opacity-10 select-none pointer-events-none">
                <span className="text-[44px] font-bold leading-none tracking-widest">
                    12<br />34
                </span>
            </div>

            <div className="relative z-10 ">
                <h2 className="text-xl font-serif font-semibold text-white tracking-wide mb-2">
                    {t('numerology.banner.title')}
                </h2>
                <p className="text-[14px] font-medium text-[#F8F5F1]/75">
                    {t('numerology.banner.subtitle')}
                </p>
            </div>
        </div>
    );
}

