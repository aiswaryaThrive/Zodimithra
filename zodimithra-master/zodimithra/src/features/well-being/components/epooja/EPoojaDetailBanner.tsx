import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import { useNativeApp } from '@/context/NativeAppContext';

interface EPoojaDetailBannerProps {
    image: string;
    name: string;
    ratingAvg: number;
    ratingCount: number;
    totalBookings: number;
}

export default function EPoojaDetailBanner({ image, name, ratingAvg, ratingCount, totalBookings }: EPoojaDetailBannerProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();


    return (
        <div className="relative h-[270px] w-full">
            <img
                src={`${MEDIA_URL}/${image}`}
                alt={name}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

            <button
                onClick={() => navigate(-1)}
                className="absolute top-4 left-4 w-10 h-10 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white"
            >
                <ArrowLeft size={20} />
            </button>

            <div className="absolute bottom-6 left-5 pr-5">
                <h1 className="text-lg font-normal tracking-wider font-serif text-white mb-2 leading-tight">
                    {name}
                </h1>
                <div className="flex items-center gap-4 text-white/90 text-sm">
                    {ratingAvg > 0 && ratingCount > 0 && (
                        <div className="flex items-center gap-1.5 font-medium">
                            <Star size={14} className="fill-[#FFB800] text-[#FFB800]" />
                            <span>{Number(ratingAvg).toFixed(1)} ({ratingCount})</span>
                        </div>
                    )}
                    <div className="flex items-center gap-1.5">
                        <Users size={14} />
                        <span>{t('epooja.detail.bookings', { count: totalBookings })}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
