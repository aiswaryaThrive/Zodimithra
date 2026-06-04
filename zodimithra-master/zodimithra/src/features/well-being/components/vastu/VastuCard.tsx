import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';
import { useNativeApp } from '@/context/NativeAppContext';

interface VastuCardProps {
    vastu: any;
}

export default function VastuCard({ vastu }: VastuCardProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();

    return (
        <div className="bg-white rounded-[16px] pb-4 overflow-hidden flex flex-col shadow-[0_2px_12px_rgba(107,66,38,0.1)] border border-border-light/50"
            onClick={() => navigate(`/well-being/vastu/${vastu.id}`)}>
            <div className="h-[147.21px] w-full bg-[#f0e8df] relative">
                {vastu.image && (
                    <img src={`${MEDIA_URL}/${vastu.image}`} alt={vastu.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                )}
            </div>
            <div className="pt-[9.1px] px-[10px] pb-[12px] flex flex-col gap-[8px] h-[72.7px]">
                <p className="font-heading font-bold text-[16px] leading-tight text-[#2A0B07] m-0 line-clamp-1">
                    {t(`vastu.items.${vastu.slug}`, { defaultValue: vastu.name })}
                </p>
                <div className="mt-auto flex items-center justify-between h-[26.6px]">
                    {showPayments ? (
                        <span className="font-heading font-bold text-[#2A0B07] text-[15px] leading-none">₹{Number(vastu.price).toLocaleString('en-IN')}/-</span>
                    ) : (
                        <span />
                    )}
                    <button className="w-[49.6px] h-full rounded-full border border-solid border-[#4A7D5B] text-[#4A7D5B] text-[12px] font-heading font-semibold hover:bg-[#4A7D5B] hover:text-white transition-all active:scale-95 flex items-center justify-center">
                        {t('vastu.list.book')}
                    </button>
                </div>
            </div>
        </div>
    );
}
