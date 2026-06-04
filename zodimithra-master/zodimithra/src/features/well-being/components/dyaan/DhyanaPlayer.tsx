import { useTranslation } from 'react-i18next';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface DhyanaPlayerProps {
    isPlaying: boolean;
    isMuted: boolean;
    progress: number;
    onToggle: () => void;
    onMuteToggle: () => void;
    onSeek: (value: number) => void;
}


export default function DhyanaPlayer({ isPlaying, isMuted, progress, onToggle, onMuteToggle, onSeek }: DhyanaPlayerProps) {
    const { t } = useTranslation();
    return (
        <div className="w-full px-5 pt-10 pb-8 bg-gradient-to-t from-white via-white/95 to-transparent flex flex-col items-center gap-6">
            <div className="w-full flex items-center gap-3">
                <button onClick={onMuteToggle} className="shrink-0">
                    {isMuted
                        ? <VolumeX size={20} className="text-[#2A0B07]" strokeWidth={1.5} />
                        : <Volume2 size={20} className="text-[#2A0B07]" strokeWidth={1.5} />
                    }
                </button>
                <div className="relative flex-1 flex items-center h-4">
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={progress}
                        onChange={(e) => onSeek(Number(e.target.value))}
                        className="w-full appearance-none h-2 rounded-full outline-none cursor-pointer
                            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#ECECEC] 
                            [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[#D1A45C] [&::-webkit-slider-thumb]:cursor-pointer
                            [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full 
                            [&::-moz-range-thumb]:bg-[#ECECEC] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-[#D1A45C] [&::-moz-range-thumb]:cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, #2A0B07 ${progress}%, #D1A45C ${progress}%)`
                        }}
                    />
                </div>
                <span className="text-[12px] font-sans font-medium text-[#2A0B07] shrink-0 w-8 text-right">{progress}%</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <button
                    onClick={onToggle}
                    className="w-20 h-20 rounded-full bg-[#EBB863] flex items-center justify-center shadow-[0_4px_20px_-4px_rgba(221,171,44,0.3)] active:scale-95 transition-all"
                >
                    {isPlaying ? (
                        <Pause size={32} className="text-[#2A0B07]" fill="#2A0B07" strokeWidth={0} />
                    ) : (
                        <Play size={32} className="text-[#2A0B07] ml-1" fill="#2A0B07" strokeWidth={0} />
                    )}
                </button>
                <p className="text-[12px] text-[#757575] font-sans font-light text-center">
                    {t('dhyana.messages.tapToBegin')}
                </p>
            </div>
        </div>
    );
}
