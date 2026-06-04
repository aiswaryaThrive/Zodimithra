import React from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import fallback from '@/assets/shared/fallback.png';

interface StickyMiniPlayerProps {
  vlog: any;
  isPlaying: boolean;
  onTogglePlay: (e: React.MouseEvent) => void;
  onSkipNext: (e: React.MouseEvent) => void;
  onSkipPrev: (e: React.MouseEvent) => void;
  onOpenPlayer: () => void;
}

export default function StickyMiniPlayer({
  vlog,
  isPlaying,
  onTogglePlay,
  onSkipNext,
  onSkipPrev,
  onOpenPlayer
}: StickyMiniPlayerProps) {
  if (!vlog) return null;

  return (
    <div
      className="fixed bottom-[74px] left-0 right-0 z-[40] bg-gradient-to-r from-[#3C2116] to-[#5D3822] px-2 py-2 flex items-center gap-2 rounded-t-[16px] shadow-[0_-4px_20px_rgba(0,0,0,0.2)] h-[60px] transition-all transform-gpu cursor-pointer"
      onClick={onOpenPlayer}
    >
      {/* Thumbnail */}
      <div className="w-10 h-10 rounded-[16px] overflow-hidden flex-shrink-0 bg-black">
        <img
          src={vlog.thumbnail || '/placeholder-vlog.jpg'}
          className="w-full h-full object-cover"
          alt=""
          onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-0.5">
        <p className="text-[#F8F5F1] text-[12px] font-semibold line-clamp-1 font-dm">
          {vlog.title}
        </p>
        <p className="text-[#F8F5F1]/60 text-[10px] line-clamp-1 font-poppins">
          {vlog.astrologer?.name || 'Astro Expert'}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-[10px] pr-1">
        <button
          onClick={(e) => { e.stopPropagation(); onSkipPrev(e); }}
          className="w-6 h-6 flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <SkipBack size={20} className="fill-current" />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onTogglePlay(e); }}
          className="w-9 h-9 bg-gradient-to-br from-[#683F27] to-[#C7A88A] rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(155,111,58,0.4)] transition-transform active:scale-90"
        >
          {isPlaying ? (
            <Pause size={18} className="text-white fill-white" />
          ) : (
            <Play size={18} className="text-white fill-white ml-0.5" />
          )}
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onSkipNext(e); }}
          className="w-6 h-6 flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <SkipForward size={20} className="fill-current" />
        </button>
      </div>
    </div>
  );
}
