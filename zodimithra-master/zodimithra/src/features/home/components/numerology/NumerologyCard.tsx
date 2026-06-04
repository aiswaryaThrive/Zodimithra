import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';

interface NumerologyCardProps {
    service: any;
}

export default function NumerologyCard({ service }: NumerologyCardProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div
            className="h-[123px] rounded-[16px] overflow-hidden flex cursor-pointer active:scale-[0.98] transition-transform border-[0.8px] border-[rgba(224,217,209,0.6)] shadow-[0px_2px_6px_0.2px_rgba(0,0,0,0.25)] bg-[linear-gradient(90deg,#FFEFA4_0%,rgba(255,239,164,0.8)_100%)]"
            onClick={() => navigate(`/well-being/book/numerology/${service.id}`, { state: { service } })}
        >
            {/* Image */}
            <div className="w-[110px] flex-shrink-0 relative">
                {service.image ? (
                    <img
                        src={`${MEDIA_URL}/${service.image}`}
                        alt={service.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#3C2116] to-[#683F27]" />
                )}
                {service.is_popular && (
                    <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-md text-white text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider border border-white/20">
                        <span>★</span>
                        <span>{t('numerology.card.popular')}</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 p-3.5 flex flex-col justify-between">
                <div className="flex flex-col gap-1">
                    <h3 className="font-serif font-bold text-[17px] text-[#2C1911] leading-[25px] line-clamp-1">
                        {service.name}
                    </h3>
                    {service.description && (
                        <p className="text-[12px] text-[#956D50] font-sans leading-[19px] line-clamp-2">
                            {service.description}
                        </p>
                    )}
                </div>
                <div>
                    <p className="text-[15px] font-bold text-[#683F27] leading-[22px]">
                        {t('numerology.card.startingFrom', { price: Number(service.price).toLocaleString('en-IN') })}
                    </p>
                </div>
            </div>
        </div>
    );
}
