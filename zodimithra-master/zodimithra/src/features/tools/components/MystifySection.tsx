import { useTranslation } from 'react-i18next';

import shopImg from '@/assets/tools/astro shop.png';
import learnImg from '@/assets/tools/learn copy.png';
import { useNavigate } from 'react-router-dom';

export default function MystifySection() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="px-5 mb-8 mt-5">
            <div className="grid grid-cols-2 gap-[14px]">
                <div className="bg-gradient-to-br from-[#FFF6D6] to-[#FDE39E] border border-[#DCC6A0] rounded-[18px] p-4 flex flex-col justify-end h-[148px] relative overflow-hidden"
                    onClick={() => { navigate("/coming-soon") }}
                >
                    <div className="absolute top-2 right-2">
                        <img src={shopImg} alt={t('tools.toolsPage.promo.shop.title')} className="h-[75px] w-auto object-contain" />
                    </div>
                    <div className="text-left relative z-10">
                        <p className="text-[15px] font-bold text-[#2A0B07] leading-tight mb-1">{t('tools.toolsPage.promo.shop.title')}</p>
                        <p className="text-[11px] text-[#2A0B07] leading-tight">{t('tools.toolsPage.promo.shop.description')}</p>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#FFF6D6] to-[#FDE39E] border border-[#DCC6A0] rounded-[18px] p-4 flex flex-col justify-end h-[148px] relative overflow-hidden"
                    onClick={() => { navigate("/coming-soon") }}>
                    <div className="absolute top-2 right-2">
                        <img src={learnImg} alt={t('tools.toolsPage.promo.learn.title')} className="h-[75px] w-auto object-contain" />
                    </div>
                    <div className="text-left relative z-10">
                        <p className="text-[15px] font-bold text-[#2A0B07] leading-tight mb-1">{t('tools.toolsPage.promo.learn.title')}</p>
                        <p className="text-[11px] text-[#2A0B07] leading-tight">{t('tools.toolsPage.promo.learn.description')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
