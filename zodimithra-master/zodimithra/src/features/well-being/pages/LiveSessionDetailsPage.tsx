import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { LiveSession } from '@/types/live-sessions/live-sessions-types';
import { MEDIA_URL } from '@/config/api';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';

// Components
import LiveSessionVideo from '../components/LiveSessionVideo';
import LiveChatFeed from '../components/LiveChatFeed';
import { Bookmark, ThumbsUp, Send } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

export default function LiveSessionDetailsPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const location = useLocation();
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const session = location.state?.session as LiveSession | undefined;
    const type = location.state?.type as 'live' | 'upcoming' | undefined;

    if (!session) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5ece4] p-5">
                <p className="text-accent-primary">Session not found.</p>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-4 px-6 py-2 bg-[#B39E8F] text-white rounded-full font-medium"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const { title, description, author, thumbnail, listener_count } = session;

    return (
        <div className="flex flex-col pb-8 bg-[#f5ece4] min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 80 }}>
            <AppBar
                title={title}
                subtitle={t('wellBeing.liveSessionsPage.subtitle')}
                showBackButton
            />

            <div className="px-5 flex flex-col gap-5">
                <LiveSessionVideo
                    image={`${MEDIA_URL}/${thumbnail}`}
                    title={title}
                    viewerCount={listener_count?.toString() || '0'}
                    isLive={type === 'live'}
                    authorName={author?.user?.name}
                    authorRole={author?.role}
                    authorAvatar={`${MEDIA_URL}/${author?.user?.image}`}
                />

                {/* Extremely prominent Join Button right under the video */}
                {/* {type === 'live' && (
                    <div
                        onClick={() => navigate('/well-being/live/room', { state: { session } })}
                        className="w-full bg-[#E53E3E] flex items-center justify-center text-white font-bold text-[16px] py-3.5 rounded-[12px] shadow-[0_4px_14px_0_rgba(229,62,62,0.39)] cursor-pointer hover:bg-[#C53030] transition-all"
                    >
                        <span className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            Join Live Room
                        </span>
                    </div>
                )} */}

                {description && description.trim().length > 0 &&
                    (
                        <div className="w-full max-w-[407px] flex flex-col items-start gap-2">
                            <p className="font-heading font-semibold text-[16px] leading-[19px] flex items-center text-black">
                                About This Session
                            </p>
                            <p className="font-sans font-normal text-[12px] leading-[1.5] flex items-center text-black">
                                {description}
                            </p>
                        </div>
                    )
                }



                <div className="w-full max-w-[391px] flex flex-row justify-between items-center h-[32px]">
                    {/* Like Button */}
                    <button className="flex flex-row justify-center items-center gap-[3px] w-[96px] h-[32px] bg-[#FCF9F7] border border-solid border-[0.5px] border-[#DCC6A0] rounded-[63px] cursor-pointer hover:bg-[#FAF6F3] transition-colors">
                        <ThumbsUp size={16} className="text-[#84644D] stroke-[1.5]" />
                        <span className="font-['Montserrat'] font-semibold text-[8px] leading-[10px] flex items-center text-[#84644D]">
                            Like
                        </span>
                    </button>

                    {/* Right Button Group */}
                    <div className="flex flex-row items-center gap-[4px] h-[32px]">
                        {/* Share Button */}
                        <button className="flex flex-row justify-center items-center w-[44px] h-[32px] bg-[#FCF9F7] border border-solid border-[0.5px] border-[#DCC6A0] rounded-[63px] cursor-pointer hover:bg-[#FAF6F3] transition-colors">
                            <Send size={12} className="text-[#84644D] stroke-[1.5]" />
                        </button>

                        {/* Bookmark/Save Button */}
                        <button className="flex flex-row justify-center items-center w-[44px] h-[32px] bg-[#FCF9F7] border border-solid border-[0.5px] border-[#DCC6A0] rounded-[63px] cursor-pointer hover:bg-[#FAF6F3] transition-colors">
                            <Bookmark size={16} className="text-[#84644D] stroke-[1.5]" />
                        </button>
                    </div>
                </div>

                {/* Primary Action Button */}
                {/* <div className="w-full bg-[#B39E8F] flex items-center justify-center border border-border-dark text-[#2d221c] font-bold text-[16px] py-3.5 rounded-[12px] shadow-sm cursor-pointer hover:bg-[#A38D7D] transition-colors">
                    Book a Consultation
                </div> */}

                {/* Only show chat feed for live sessions */}
                {type === 'live' && <LiveChatFeed />}
            </div>
        </div>
    );
}
