import { User, Clock } from 'lucide-react';
import fallback from '@/assets/shared/fallback.png';

export interface FeaturedLiveCardProps {
    title: string;
    image: string;
    author: string;
    authorRole: string;
    authorAvatar: string;
    listenersCount: string | number;
    duration: string;
}

export default function FeaturedLiveCard({
    title,
    image,
    author,
    authorRole,
    authorAvatar,
    listenersCount,
    duration
}: FeaturedLiveCardProps) {
    return (
        <div className="px-5 mb-8">
            <div className="bg-[#FCF9F7] border border-[#DCC6A0]/50  rounded-[24px] p-4 shadow-[0_4px_20px_rgba(187,138,105,0.08)] flex flex-col gap-4">
                <div className="relative w-full h-[160px] rounded-[16px] overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                    />
                </div>

                <div className="flex flex-col gap-3 px-1">
                    <p className="text-[17px] text-primary font-[600]">{title}</p>
                    <div className="flex items-center gap-3">
                        <img src={authorAvatar} alt="Avatar" className="w-[35px] h-[35px] rounded-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                        <div className="flex flex-col leading-tight gap-1">
                            <span className="text-[14px] font-[700] text-[#4A3E38]">{author}</span>
                            <span className="text-[13px] text-[#8B7A70]">{authorRole}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 mt-1 text-[#8B7A70] text-[13px] font-medium">
                        <div className="flex items-center gap-1.5">
                            <User size={16} className="stroke-[2]" />
                            <span className='font-[400] text-[13px]'>{listenersCount} listening</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} className="stroke-[2]" />
                            <span className='font-[400] text-[13px]'>{duration}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
