import React from 'react';
import { Play, Pause, Eye, Heart } from 'lucide-react';
import { fmt } from '@/utils/common-utils';
import fallback from '@/assets/shared/fallback.png';

interface EpisodeListItemProps {
  vlog: any;
  isSelected?: boolean;
  isPlaying?: boolean;
  onSelect: (v: any) => void;
  onHeartToggle?: (e: React.MouseEvent) => void;
}

export default function EpisodeListItem({
  vlog,
  isSelected,
  isPlaying,
  onSelect,
  onHeartToggle
}: EpisodeListItemProps) {
  const thumb = vlog.thumbnail || '/placeholder-vlog.jpg';

  return (
    <div
      onClick={() => onSelect(vlog)}
      className={`mx-4 flex h-[126.5px] p-0 rounded-[16px] bg-white border border-[#E0D9D1]/60 cursor-pointer transition-all active:scale-[0.98] overflow-hidden ${isSelected ? 'ring-2 ring-[#C49A4A]' : ''
        }`}
    >
      {/* Thumbnail Part */}
      <div className="relative w-[110px] h-full flex-shrink-0 bg-gray-100">
        <img src={thumb} alt={vlog.title} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />

        <div className={`absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center shadow-md transition-transform bg-white/80`}>
          {isPlaying ? (
            <Pause size={14} className="text-black fill-black" />
          ) : (
            <Play size={14} className="text-black fill-black ml-0.5" />
          )}
        </div>

        {/* Top left views */}
        {vlog.views_count > 0 && (
          <div className="absolute top-1.5 left-1.5 bg-black/55 text-white text-[9px] px-[6px] py-[2px] rounded-[14px] flex items-center gap-1 font-poppins">
            <Eye size={10} />
            <span>{fmt.views(vlog.views_count)}</span>
          </div>
        )}
      </div>

      {/* Info Part */}
      <div className="flex-1 min-w-0 flex flex-col p-3 relative">
        <div className="flex items-center gap-1.5 mb-1.5">
          {(vlog.categories || []).map((cat: any) => (
            <span key={cat.id} className="text-[10px] font-semibold text-[#683F27] bg-[#E6DED6] px-2 py-0.5 rounded-[4px] flex items-center uppercase tracking-[0.25px] font-sofia">
              {cat.name}
            </span>
          ))}
          {vlog.is_live && (
            <span className="text-[10px] font-semibold text-white bg-[#EF4444] px-2 py-0.5 rounded-[4px] flex items-center uppercase tracking-[0.25px] font-sofia">
              LIVE
            </span>
          )}
        </div>

        <h4 className="text-[14px] font-semibold text-[#2C1911] line-clamp-2 leading-[18px] mb-1 font-sofia">
          {vlog.title}
        </h4>

        {vlog.astrologer?.name && (
          <p className="text-[11px] font-medium text-[#683F27] leading-tight font-poppins">
            {vlog.astrologer.name}
          </p>
        )}

        <div className="flex items-center justify-between absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-1 text-[10px] text-[#956D50] font-poppins">
            {vlog.publish_date && <span>{fmt.date(vlog.publish_date)}</span>}
            {vlog.duration && (
              <>
                <span>·</span>
                <span>{fmt.duration(vlog.duration)}</span>
              </>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onHeartToggle?.(e);
            }}
            className="text-[#2C1911] opacity-40 hover:opacity-100 transition-opacity"
          >
            <Heart size={14} className="fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
}
