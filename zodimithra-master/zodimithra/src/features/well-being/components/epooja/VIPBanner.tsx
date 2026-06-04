import { useTranslation } from 'react-i18next';

export default function VIPBanner() {
    const { t } = useTranslation();

    return (
        <div className="bg-gradient-to-r from-[#412417] to-[#79482d] rounded-[24px] p-6 mb-2 text-white shadow-md">
            <span className="text-[10px] font-normal text-white/80 tracking-widest uppercase mb-1">
                {t('epooja.vipBanner.tag')}
            </span>
            <h2 className="text-[22px] font-heading font-bold text-white leading-tight mt-2">
                {t('epooja.vipBanner.title')}
            </h2>
            <p className="text-[13px] text-white/80 font-heading font-normal mt-3 leading-relaxed">
                {t('epooja.vipBanner.description')}
            </p>
        </div>
    );
}