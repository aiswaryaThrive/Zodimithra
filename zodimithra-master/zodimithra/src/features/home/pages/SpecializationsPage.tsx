import { useEffect } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetSpecializationsQuery } from '@/store/home/api/home-api';
import { MEDIA_URL } from '@/config/api';
import { useNativeApp } from '@/context/NativeAppContext';
import fallback from '@/assets/shared/fallback.png';

export default function SpecializationsPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { data: specializations, isLoading } = useGetSpecializationsQuery();
    const navigate = useNavigate();
    const { statusBarHeight } = useNativeApp();

    return (
        <div className="min-h-screen bg-background" style={{ paddingTop: statusBarHeight }}>
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-b border-border/30">
                <button onClick={() => navigate(-1)} className="p-1">
                    <ArrowLeft size={22} className="text-text-primary" />
                </button>
                <h1 className="text-lg font-bold text-text-primary">All Specializations</h1>
            </div>

            {/* Content */}
            <div className="p-4">
                {isLoading ? (
                    <div className="grid grid-cols-2 gap-[15px]">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="bg-card-bg rounded-[20px] shadow-[0_4px_15px_rgba(187,138,105,0.05)] overflow-hidden animate-pulse">
                                <div className="w-full h-[80px] bg-[#e8ded3]" />
                                <div className="p-3 px-5">
                                    <div className="h-3 bg-[#e8ded3] rounded-full w-3/4" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : specializations && specializations.length > 0 ? (
                    <div className="grid grid-cols-2 gap-[15px]">
                        {specializations.map((spec: any) => (
                            <div key={spec.id} className="bg-card-bg rounded-[20px] shadow-[0_4px_15px_rgba(187,138,105,0.05)] overflow-hidden flex flex-col"
                            >
                                <div className="w-full h-[80px] bg-[#f5ece4]">
                                    {spec.image_url || spec.image ? (
                                        <img className="w-full h-full object-cover" src={spec.image_url ?? `${MEDIA_URL}/${spec.image}`} alt={spec.name} onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-2xl text-text-secondary">✦</div>
                                    )}
                                </div>
                                <div className="flex items-center justify-between p-3 px-5 bg-card-bg">
                                    <span className="text-[0.85rem] font-medium text-text-primary capitalize">{spec.name}</span>
                                    <ChevronRight size={16} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <p className="text-2xl mb-2">✦</p>
                        <p className="text-text-secondary text-sm">No specializations available yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
