import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useGetSpecializationsQuery } from '@/store/home/api/home-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';

export default function ServicesGrid() {
    const { t } = useTranslation();
    const { data: specializations, isLoading } = useGetSpecializationsQuery();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="py-10 flex items-center justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    const displayedSpecs = specializations?.slice(0, 4) || [];
    const hasMore = (specializations?.length || 0) > 4;

    return (
        <section className="mb-4">
            <div className="grid grid-cols-2 gap-2">
                {displayedSpecs?.map((spec: any) => (
                    <div>
                        <div key={spec.id} className="relative rounded-2xl shadow-lg shadow-black/50 overflow-hidden flex flex-col h-[130px] cursor-pointer group border border-white/5"
                            onClick={() => {
                                if (spec?.slug === "tarot-reading") {
                                    navigate("/home/daily-tarot");
                                }
                                else if (spec?.slug === "numerology") {
                                    navigate("/home/numerology-calculator");
                                }
                            }}>
                            {spec.image ? (
                                <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={`${MEDIA_URL}/${spec.image}`} alt={spec.name} onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                            ) : (
                                <div className="absolute inset-0 w-full h-full bg-[#351C15] flex items-center justify-center text-2xl text-text-secondary group-hover:scale-105 transition-transform duration-300">✦</div>
                            )}
                            {/* <div className="absolute inset-x-0 bottom-0 h-[70px] bg-gradient-to-t from-[#200A05]/95 via-[#200A05]/70 to-transparent" /> */}
                            <div className="absolute bottom-0 py-1.5 bg-black/60 w-full text-center">
                                <span className="text-sm font-semibold tracking-wide text-text-light capitalize">
                                    {t(`specializations.${spec.slug}`, { defaultValue: spec.name })}
                                </span>
                            </div>
                        </div>
                    </div>

                ))}
            </div>
            {hasMore && (
                <div className="flex justify-end mt-2">
                    <button
                        onClick={() => navigate('/specializations')}
                        className="text-[0.8rem] font-semibold text-primary flex items-center gap-1 hover:underline"
                    >
                        {t('home.viewAll')} <ChevronRight size={14} />
                    </button>
                </div>
            )}
        </section>
    );
}
