import { useTranslation } from 'react-i18next';

export default function VastuVIPBanner() {
    const { t } = useTranslation();
    return (
        <div className="bg-gradient-to-br from-[#3C2116] to-[#824E30] rounded-[24px] p-6 mb-4 text-white shadow-md relative overflow-hidden">
            {/* Background Symbol */}
            <div className="absolute -right-2 -top-2 text-[100px] text-white opacity-[0.06] font-sans leading-none pointer-events-none">
                卍
            </div>

            <div className="relative z-10">
                <span className="text-[10px] font-medium text-white/80 tracking-[1.5px] uppercase mb-1 block">
                    {t('vastu.vipBanner.tag')}
                </span>
                <h2 className="text-[22px] font-heading font-semibold text-[#ECECEC] leading-[28px] mt-1">
                    {t('vastu.vipBanner.title')}
                </h2>
                <p className="text-[12px] text-white/80 font-sans font-medium mt-3 leading-[20px] max-w-[90%]">
                    {t('vastu.vipBanner.description')}
                </p>
            </div>
        </div>
    );
}
