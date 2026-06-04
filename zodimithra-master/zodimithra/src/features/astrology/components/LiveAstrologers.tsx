import { MEDIA_URL } from '@/config/api';
import { Skeleton } from '@/components/ui/skeleton';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { LiveSession } from '@/types/live-sessions/live-sessions-types';
import guestImg from '@/assets/common/guest.jpg';

interface LiveAstrologersProps {
    sessions: LiveSession[];
    isLoading: boolean;
}

export default function LiveAstrologers({ sessions, isLoading }: LiveAstrologersProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="w-full mb-4">
                <div className="flex flex-nowrap gap-2 px-5 w-full overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex flex-col items-center gap-1.5 shrink-0">
                            <Skeleton className="w-24 h-24 rounded-full" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (sessions.length === 0) {
        return null;
    }

    return (
        <div className="w-full mb-4">
            <div className="flex flex-nowrap gap-2 px-5 w-full overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
                {sessions.map((session) => (
                    <div
                        key={session.id}
                        className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer"
                        onClick={() => navigate(`/well-being/live?astrologer_id=${session.author_id}`)}
                    >
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-2 border-red-400 overflow-hidden bg-accent-gray">
                                <img
                                    src={(session?.author?.user?.image ? `${MEDIA_URL}/${session.author.user.image}` : null) || session?.author?.image || guestImg}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm">
                                {t('astrology.live')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
