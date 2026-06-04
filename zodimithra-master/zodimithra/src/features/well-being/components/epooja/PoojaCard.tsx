import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';
import { useNativeApp } from '@/context/NativeAppContext';

interface PoojaCardProps {
    pooja: any;
}

export default function PoojaCard({ pooja }: PoojaCardProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();

    return (
        <div className="bg-white rounded-[24px] pb-4 overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(45,17,13,0.08)] border border-border-light/50"
            onClick={() => navigate(`/well-being/epooja/${pooja.id}`)}>
            <div className="h-[160px] w-full bg-[#f0e8df] relative">
                {pooja.image && (
                    <img src={`${MEDIA_URL}/${pooja.image}`} alt={pooja.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                )}
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <p className="font-heading font-bold text-[16px] leading-tight text-text-primary mb-3 line-clamp-2">
                    {t(`epooja.items.${pooja.slug}`, { defaultValue: pooja.name })}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2">
                    {showPayments ? (
                        <span className="font-heading font-bold text-text-primary text-[15px]">₹{Number(pooja.price).toLocaleString('en-IN')}/-</span>
                    ) : (
                        <span />
                    )}
                    <button className="px-6 py-2 rounded-full border border-[#4A7D5B] text-[#4A7D5B] text-[13px] font-semibold hover:bg-[#4A7D5B] hover:text-white transition-all active:scale-95">
                        {t('epooja.list.book')}
                    </button>
                </div>
            </div>
        </div>
    );
}

