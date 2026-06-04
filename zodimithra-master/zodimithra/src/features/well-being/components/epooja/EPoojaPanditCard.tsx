import { CheckCircle2, CircleCheckBig, HandPlatter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import guestImg from '@/assets/common/guest.jpg';
import fallback from '@/assets/shared/fallback.png';

interface EPoojaPanditCardProps {
    pandit: any;
}

export default function EPoojaPanditCard({ pandit }: EPoojaPanditCardProps) {
    const { t } = useTranslation();
    if (!pandit) return null;

    return (
        <div className="bg-white rounded-xl p-4 flex items-center gap-4 mb-4"
            style={{
                boxShadow: '0 4px 20px rgba(107, 79, 59, 0.08), 0 2px 8px rgba(0, 0, 0, 0.02)'
            }}>
            <div className="w-[50px] h-[50px] bg-[#f0e8df] rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                {pandit.image ? (
                    <img src={`${MEDIA_URL}/${pandit.image}`} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                ) : (
                    <img src={guestImg} alt="" className="w-full h-full object-cover" />
                )}
            </div>
            <div className="flex-grow">
                <h4 className="font-semibold text-[15px] text-[#2B231D] mb-0.5">{t('epooja.detail.pandit.prefix')}{pandit.name}</h4>
                <p className="text-[#846b5a] text-xs">{pandit?.role ?? t('epooja.detail.pandit.defaultRole')}</p>
            </div>
            {
                pandit?.is_verified && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-[#4A7D5B]/10 text-[#4A7D5B] rounded-3xl text-xs font-semibold ">
                        <CircleCheckBig size={14} />
                        {t('epooja.detail.pandit.verified')}
                    </div>
                )
            }
        </div>
    );
}
