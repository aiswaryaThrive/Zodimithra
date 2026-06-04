import { Play, Pause, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import rectangle from '@/assets/listen/rectangle.png';
import { useState, useRef, useEffect } from 'react';
import { formatDuration, formatPlays } from '@/utils/common-utils';
import { MEDIA_URL } from '@/config/api';
import type { Mantra } from '@/types/well-being/mantra-types';

interface MantraCardProps {
    item: Mantra;
}

export default function MantraCard({ item }: MantraCardProps) {
    const { t } = useTranslation();
    const [isPlaying, setIsPlaying] = useState(false);
    const [localPlays, setLocalPlays] = useState<number>(item.play_count ?? 0);
    const [remainingTime, setRemainingTime] = useState<number | null>(item.duration ?? null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const astrologer = item.astrologer;
    const thumbnailSrc = item.thumbnail ? `${MEDIA_URL}/${item.thumbnail}` : rectangle;
    const audioSrc = item.audio_file ? `${MEDIA_URL}/${item.audio_file}` : null;

    const imgPath = astrologer?.image || astrologer?.user?.image;
    const creatorImage = imgPath ? (imgPath.startsWith('http') ? imgPath : `${MEDIA_URL}/${imgPath}`) : undefined;
    const astrologerName = astrologer?.name || astrologer?.user?.name || t('wellBeing.unknown');
    const astrologerRole = astrologer?.role;

    const handleTogglePlay = async () => {
        if (!audioSrc) {
            console.warn("No audio file available for this mantra");
            return;
        }

        if (!audioRef.current) {
            audioRef.current = new Audio(audioSrc);
            audioRef.current.onended = () => {
                setIsPlaying(false);
                setRemainingTime(item.duration ?? null);
                setLocalPlays(prev => prev + 1);
            };
            audioRef.current.ontimeupdate = () => {
                if (audioRef.current && item.duration) {
                    const timeLeft = Math.max(0, item.duration - Math.floor(audioRef.current.currentTime));
                    setRemainingTime(timeLeft);
                }
            };
        }

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            try {
                await audioRef.current.play();
                setIsPlaying(true);
            } catch (error) {
                console.error("Audio playback failed:", error);
            }
        }
    };

    useEffect(() => {
        setRemainingTime(item.duration ?? null);
        setLocalPlays(item.play_count ?? 0);

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [item.id, item.duration, item.play_count]);

    return (
        <div className="bg-[#FFFBF8] rounded-[24px] overflow-hidden border border-[#EBE3DC]/50 shadow-[0_2px_15px_rgba(187,138,105,0.06)] w-full mb-3">
            {/* Top Part: Thumbnail + Info + Play Button & Plays */}
            <div className="px-4 py-1 flex items-center gap-4">
                {/* Thumbnail */}
                <img
                    src={thumbnailSrc}
                    alt={item.title}
                    className="w-[74px] h-[62px] rounded-[12px] bg-[#EBE7E1] object-cover shrink-0"
                />

                {/* Title & Subtitle */}
                <div className="flex flex-col flex-1 min-w-0">
                    <p className="text-[17px] font-semibold text-[#1A0C05] leading-tight mb-1.5 truncate">{item.title}</p>
                    {(item.subtitle || item.language) && (
                        <p className="text-[14px] text-[#1A0C05]/70 truncate">
                            {item?.language}{item.subtitle ? ` • ${item.subtitle}` : ''}
                        </p>
                    )}
                </div>

                {/* Play Button & Plays count column */}
                <div className="flex flex-col items-end gap-2.5 shrink-0">
                    <button
                        onClick={handleTogglePlay}
                        className="w-[44px] h-[44px] rounded-full bg-[#1A0C05] flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                        {isPlaying ? (
                            <Pause size={24} fill="white" className="text-white" />
                        ) : (
                            <Play size={24} fill="white" className="text-white ml-0.5" />
                        )}
                    </button>
                    <div className="flex items-center gap-1.5 text-[#1A0C05]">
                        {/* <Headphones size={16} /> */}
                        <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.3474 5.33455V5.34295C10.3473 5.41668 10.3116 5.48753 10.2478 5.54064C10.1839 5.59376 10.0969 5.62502 10.005 5.62787C9.99043 5.62578 9.97565 5.62253 9.96194 5.61816L9.9636 5.6186C9.82422 5.44425 9.63316 5.30025 9.40745 5.19944C9.18173 5.09862 8.92838 5.04412 8.66998 5.04079H8.66888C8.22529 5.05605 7.80741 5.21181 7.50713 5.47382C7.20685 5.73584 7.04875 6.08266 7.06758 6.43804V6.43539V9.21044C7.04964 9.56426 7.20744 9.90935 7.50643 10.1702C7.80542 10.431 8.22123 10.5862 8.66281 10.6019H8.74608C8.85305 10.6019 8.95506 10.5825 9.04605 10.5485L9.04164 10.5498V10.5525C9.13354 10.5195 9.22434 10.484 9.31403 10.446C9.62397 10.3069 9.90444 10.1293 10.145 9.91988L10.1472 9.91812C10.5674 9.54299 10.859 9.087 10.9936 8.59465L10.998 8.57521C11.0041 8.554 11.0129 8.53015 11.0184 8.50895C11.2352 7.67979 11.3592 6.7265 11.3592 5.75068C11.3592 5.44499 11.3471 5.14181 11.3228 4.84112L11.3256 4.88221C11.3031 3.61274 10.7172 2.39115 9.673 1.43614L9.67962 1.44232C9.67962 1.43967 9.67631 1.43967 9.67355 1.43747C9.45439 1.24594 9.21552 1.0695 8.95948 0.91002L8.94624 0.902069C8.69359 0.742183 8.42212 0.602374 8.13566 0.484618L8.10699 0.473574C7.36016 0.160378 6.52925 -0.00216932 5.68629 2.18628e-05H5.67747C4.82528 -0.00104119 3.98577 0.165351 3.2325 0.484618L3.26118 0.473574C2.9408 0.607865 2.6662 0.750108 2.40924 0.909578L2.42193 0.902069C2.15284 1.06817 1.91463 1.24354 1.69571 1.43393L1.69186 1.43702L1.68579 1.44188C0.639454 2.39008 0.053168 3.60787 0.0337571 4.87337V4.8769C-0.0625396 6.12228 0.0474117 7.37239 0.360745 8.59465L0.341445 8.50365C0.348062 8.53059 0.355231 8.55312 0.363502 8.57477L0.361848 8.56991C0.494997 9.07036 0.789487 9.53413 1.21599 9.91503L1.21323 9.91238C1.45089 10.1196 1.72549 10.2949 2.02987 10.4332L2.04641 10.4403C2.12141 10.4756 2.21073 10.5114 2.30337 10.5423L2.31881 10.5467V10.5441C2.40538 10.5768 2.50684 10.5958 2.61382 10.5962H2.69377C3.13628 10.5804 3.55293 10.4247 3.85253 10.1634C4.15213 9.90198 4.31026 9.55617 4.29232 9.2016V9.20426V6.43406C4.31041 6.07959 4.15238 5.73382 3.85286 5.4725C3.55334 5.21118 3.13674 5.05563 2.69432 5.03991H2.69101C2.43401 5.04272 2.18189 5.09653 1.9572 5.19651C1.7325 5.2965 1.54226 5.43955 1.40347 5.61285L1.39961 5.61771C1.38472 5.61771 1.36983 5.62699 1.35549 5.62699C1.26343 5.62425 1.17627 5.59304 1.11232 5.53991C1.04836 5.48678 1.01259 5.41587 1.01251 5.34206V5.33323V5.33367C1.01251 5.3266 1.02134 5.32174 1.02134 5.31733C1.0274 5.18966 1.03623 5.05935 1.04505 4.93124C1.06986 4.54383 1.13824 4.17983 1.24742 3.82908L1.23694 3.8684C1.40159 3.28777 1.72348 2.74321 2.17986 2.27325L2.17158 2.28253C2.3298 2.11898 2.50564 1.96687 2.69708 1.82797C2.74395 1.79263 2.79192 1.76171 2.83879 1.72858C3.1501 1.51589 3.49561 1.3376 3.86608 1.19848L3.8942 1.1892C4.45535 0.980659 5.0666 0.872862 5.68519 0.873355H5.68629C6.33696 0.873355 6.95399 0.989534 7.5065 1.19716L7.48003 1.18832C7.86312 1.33001 8.22025 1.51296 8.5415 1.73211L8.53544 1.72769C8.58231 1.76082 8.63028 1.79396 8.67439 1.82709C8.86583 1.96599 9.04167 2.11809 9.19989 2.28164C9.64519 2.74156 9.96051 3.27345 10.1241 3.84057L10.1307 3.86796C10.2305 4.17983 10.3 4.54339 10.3248 4.91666L10.3253 4.9308V4.95907C10.3253 5.08511 10.3349 5.20925 10.354 5.33146L10.3523 5.31688C10.3463 5.31954 10.3463 5.32395 10.3463 5.33323L10.3474 5.33455Z" fill="#2A0B07" />
                        </svg>

                        <span className="text-[13px] font-medium whitespace-nowrap">
                            {formatPlays(localPlays)} {t('wellBeing.mantrasPage.plays')}
                        </span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="h-[0.5px] w-[100%] mx-auto bg-[#2A0B07]" />

            {/* Bottom Part: Creator */}
            <div className="px-5 py-3.5 flex items-center gap-3">
                {creatorImage ? (
                    <img
                        src={creatorImage}
                        alt={astrologerName}
                        className="w-[38px] h-[38px] rounded-full object-cover shrink-0"
                    />
                ) : (
                    <div className="w-[38px] h-[38px] rounded-full bg-[#DCC6A0] shrink-0 flex items-center justify-center text-white text-sm font-medium">
                        {astrologerName.charAt(0).toUpperCase()}
                    </div>
                )}
                <span className="text-[15px] font-medium text-[#1A0C05] capitalize">
                    {astrologerName}{astrologerRole ? `, ${astrologerRole}` : ''}
                </span>
            </div>
        </div>
    );
}
