import type { DetailedContent } from '@/types/content/content-types';
import { Play, FileText, Eye, Edit, Trash2 } from 'lucide-react';


interface ContentCardProps {
  content: DetailedContent;
  onEdit: () => void;
  onDelete: () => void;
}

export function ContentCard({ content, onEdit, onDelete }: ContentCardProps) {
  const typeColors = {
    video: 'bg-purple-100 text-purple-700',
    article: 'bg-amber-100 text-amber-700',
  };

  return (
    <div className="bg-white/50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border border-indigo-100/50 mb-3">
      <div className="relative h-40 bg-gradient-to-br from-indigo-100 to-violet-100">
        <img
          src={content.thumbnail_url || 'https://placehold.co/400x200?text=No+Thumbnail'}
          alt={content.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Handle broken image by showing a placeholder
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x200?text=No+Thumbnail';
          }}
        />
        {content.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 text-indigo-600 ml-1" fill="currentColor" />
            </div>
          </div>
        )}
        <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs backdrop-blur-sm ${typeColors[content.type]}`}>
          {content.type === 'video' ? (
            <div className="flex items-center gap-1">
              <Play className="w-3 h-3" />
              <span>Video</span>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              <span>Article</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-gray-900 mb-2 line-clamp-2">{content.title}</h3>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-gray-600 text-sm">
            <Eye className="w-4 h-4" />
            <span>{content.views.toLocaleString()} views</span>
          </div>
          <span className="text-gray-500 text-sm">{content.datePublished}</span>
        </div>

        <div className="flex gap-2">
          <div
            onClick={onEdit}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all"
          >
            <Edit className="w-4 h-4" />
            <span className="text-sm">Edit</span>
          </div>
          <div
            onClick={onDelete}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}