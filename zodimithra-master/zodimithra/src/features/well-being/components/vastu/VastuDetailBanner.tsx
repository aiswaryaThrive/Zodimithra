import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';

interface VastuDetailBannerProps {
    image: string;
    name: string;
    ratingAvg: number;
    ratingCount: number;
    totalBookings: number;
}

export default function VastuDetailBanner({ image, name, ratingAvg, ratingCount, totalBookings }: VastuDetailBannerProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="relative h-[280px] w-full px-4 pt-2">
            <div className="w-full h-full rounded-t-[24px] overflow-hidden relative shadow-lg">
                <img
                    src={`${MEDIA_URL}/${image}`}
                    alt={name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-95 transition-all shadow-sm"
                >
                    <ChevronLeft size={28} />
                </button>

                <div className="absolute bottom-6 left-5 right-5">
                    <h1 className="text-[24px] font-heading font-bold text-white mb-2 leading-tight">
                        {name}
                    </h1>
                    <div className="flex items-center gap-4 text-white/90">
                        <div className="flex items-center gap-1.5 text-[13px] font-sans font-medium">
                            <Star size={14} className="fill-[#FFB800] text-[#FFB800]" />
                            <span>{ratingAvg || '4.9'} ({ratingCount || '3200'})</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[13px] font-sans font-medium">
                            <Users size={14} className="text-white/80" />
                            <span>{totalBookings || '20K+'}+ consulted</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
