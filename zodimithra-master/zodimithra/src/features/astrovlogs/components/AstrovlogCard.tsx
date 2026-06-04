import { Play, Star, Eye, Clock } from 'lucide-react';

interface AstrovlogCardProps {
  vlog: any;
  onSelect: (vlog: any) => void;
  isSelected?: boolean;
}

export default function AstrovlogCard({ vlog, onSelect, isSelected }: AstrovlogCardProps) {
  const formatDuration = (seconds: number | null) => {
    if (!seconds) return '--:--';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return 'N/A';
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }
    if (bytes < 1024 * 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  const publishDate = vlog.publish_date
    ? new Date(vlog.publish_date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not scheduled';

  return (
    <div
      onClick={() => onSelect(vlog)}
      className={`flex gap-4 p-4 rounded-lg cursor-pointer transition-all ${
        isSelected
          ? 'bg-primary/10 border border-primary/50'
          : 'bg-gray-900/50 hover:bg-gray-800/70'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-black">
        {vlog.thumbnail ? (
          <img
            src={vlog.thumbnail}
            alt={vlog.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <Play className="text-gray-500" size={32} />
          </div>
        )}

        {/* Duration Badge */}
        {vlog.duration && (
          <div className="absolute bottom-1 right-1 bg-black/70 px-2 py-1 rounded text-white text-xs flex items-center gap-1">
            <Clock size={12} />
            {formatDuration(vlog.duration)}
          </div>
        )}

        {/* Live Badge */}
        {vlog.is_live && (
          <div className="absolute top-1 left-1 bg-red-500 px-2 py-1 rounded text-white text-xs font-semibold">
            LIVE
          </div>
        )}

        {/* Premium Badge */}
        {vlog.is_premium && (
          <div className="absolute top-1 right-1 bg-amber-500 px-2 py-1 rounded text-white text-xs font-semibold flex items-center gap-1">
            <Star size={12} className="fill-white" />
            Premium
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-text-primary font-semibold text-sm line-clamp-2 mb-2">
          {vlog.title}
        </h3>

        {vlog.description && (
          <p className="text-text-secondary text-xs line-clamp-2 mb-3">
            {vlog.description}
          </p>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          {/* Duration */}
          {vlog.duration && (
            <div className="flex items-center gap-1 text-text-secondary">
              <Clock size={14} className="text-primary" />
              <span>{formatDuration(vlog.duration)}</span>
            </div>
          )}

          {/* Views */}
          <div className="flex items-center gap-1 text-text-secondary">
            <Eye size={14} className="text-blue-500" />
            <span>{vlog.views_count.toLocaleString()} views</span>
          </div>

          {/* Resolution */}
          {vlog.resolution && (
            <div className="text-text-secondary">
              📺 {vlog.resolution}
            </div>
          )}

          {/* File Size */}
          {vlog.file_size && (
            <div className="text-text-secondary">
              💾 {formatFileSize(vlog.file_size)}
            </div>
          )}

          {/* Format */}
          {vlog.video_format && (
            <div className="text-text-secondary">
              🎥 {vlog.video_format.toUpperCase()}
            </div>
          )}

          {/* Publish Date */}
          <div className="text-text-secondary">
            📅 {publishDate}
          </div>
        </div>
      </div>

      {/* Play Button Overlay */}
      {!isSelected && (
        <button
          className="bg-primary/80 hover:bg-primary text-white p-3 rounded-full transition transform hover:scale-110 self-center"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(vlog);
          }}
        >
          <Play size={20} className="fill-white" />
        </button>
      )}
    </div>
  );
}
