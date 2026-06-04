import { User, Clock, Calendar, MoreVertical } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import fallback from '@/assets/shared/fallback.png';

export interface SessionCardProps {
    title: string;
    image: string;
    author: string;
    authorRole: string;
    authorAvatar: string;
    listenersCount?: string | number;
    startDateText?: string;
    startInBadgeText?: string | null;
    duration: string | number;
    isLive?: boolean;
    onClick?: () => void;
}

function formatDuration(duration: string | number, t: any): string {
    if (typeof duration === 'string' && isNaN(Number(duration))) {
        return duration;
    }
    const mins = typeof duration === 'number' ? duration : Number(duration);
    if (!mins || mins <= 0) return '';
    if (mins < 60) return `${mins} ${t('wellBeing.sessionCard.mins')}`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs}:${rem}` : `${hrs} ${t('wellBeing.sessionCard.hr')}`;
}

export default function SessionCard({
    title,
    image,
    author,
    authorRole,
    authorAvatar,
    listenersCount,
    startDateText,
    startInBadgeText,
    duration,
    isLive,
    onClick
}: SessionCardProps) {
    const { t } = useTranslation();
    const durationLabel = formatDuration(duration, t);

    return (
        <div
            onClick={onClick}
            className="cursor-pointer bg-transparent flex flex-col gap-[13px] mb-6 pt-2"
        >
            <div className="relative w-full h-[155px] rounded-[20px] overflow-hidden group bg-[#2A0B07]/20">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                />

                {/* Live/Status Badge */}
                {isLive ? (
                    <div className="absolute top-[10px] left-[10px] bg-[#2A0B07]/50 w-[61px] h-[21px] rounded-[20px] flex items-center justify-center gap-[5px]">
                        <div className="w-2 h-2 rounded-full bg-[#FF383C]" />
                        <span className="text-[#ECECEC] text-[12px] font-semibold leading-[30px] flex items-center">{t('wellBeing.sessionCard.live')}</span>
                    </div>
                ) : startInBadgeText ? (
                    <div className="absolute top-[10px] left-[10px] bg-[#2A0B07]/80 px-2 h-[21px] rounded-[2px] flex items-center justify-center">
                        <span className="text-[#ECECEC] text-[10px] font-bold leading-tight">{startInBadgeText}</span>
                    </div>
                ) : null}

                {/* Duration Badge */}
                {durationLabel && (
                    <div className="absolute bottom-[10px] right-[10px] bg-[#2A0B07]/80 min-w-[37px] h-[15px] px-[5px] rounded-[2px] flex items-center justify-center">
                        <span className="text-[#ECECEC] text-[10px] font-bold leading-[22px] flex items-center tracking-tight">
                            {durationLabel}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex items-start gap-[7px] px-3">
                {/* Author Avatar */}
                <img
                    src={authorAvatar}
                    alt={author}
                    className="w-[30px] h-[30px] rounded-full object-cover mt-0.5 flex-shrink-0"
                    onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                />

                {/* Content */}
                <div className="flex-1 flex flex-col min-w-0">
                    <h3 className="text-[13px] text-[#2A0B07] font-semibold line-clamp-1 mb-0.5">
                        {title}
                    </h3>

                    <div className="flex items-center text-[10px] text-[#2A0B07] font-medium truncate">
                        <span>{author}</span>
                        {authorRole && (
                            <span className="">, {authorRole}</span>
                        )}
                        <span className="mx-1 opacity-60">.</span>
                        <span className="">
                            {startDateText || `${listenersCount} ${t('wellBeing.sessionCard.listening')}`}
                        </span>
                    </div>
                </div>

                {/* More Action */}
                <button
                    className="p-1 -mr-1 hover:bg-black/5 rounded-full transition-colors self-start mt-0.5"
                    onClick={(e) => { e.stopPropagation(); /* Handle more action */ }}
                >
                    <MoreVertical size={20} className="text-[#2A0B07]" />
                </button>
            </div>
        </div>
    );
}

