// wellness/components/wellness-card.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSaveContentsMutation } from "@/store/contents/content-api";
import { cn } from "@/lib/utils";
import { Lock, Play, BookOpen, Eye } from "lucide-react";

export type WellnessItem = {
  id: number;
  title: string;
  description: string;
  user?: { name: string };
  file_full_url: string;
  type: "video" | "article";
  is_paid: number;
  price?: number;
  is_saved?: boolean;
  thumbnail_url?: string;
  views_count?: number;
  duration?: string;
};

interface WellnessCardProps {
  item: WellnessItem;
  onCardClick: (item: WellnessItem) => void;
  delay?: number;
}

export function WellnessCard({ item, onCardClick, delay = 0 }: WellnessCardProps) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(item?.is_saved || false);
  const [isHovered, setIsHovered] = useState(false);
  const [saveContent, { isLoading: isSaving }] = useSaveContentsMutation();

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const result = await saveContent(item.id).unwrap();
      setSaved(result.saved);
    } catch (error) {
      console.error("Failed to toggle save:", error);
    }
  };

  const handleClick = () => {
    onCardClick(item);
  };

  const getTypeIcon = () => {
    if (item.type === "video") {
      return <Play className="w-3 h-3" />;
    }
    return <BookOpen className="w-3 h-3" />;
  };

  const getTypeColor = () => {
    if (item.type === "video") {
      return "bg-red-100 text-red-600";
    }
    return "bg-blue-100 text-blue-600";
  };

  return (
    <article
      className={cn(
        "group relative rounded-2xl border border-gray-200 bg-[#FFFFFF33] backdrop-blur-sm",
        "p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02]",
        "hover:border-gray-300 hover:bg-white"
      )}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Premium Badge */}
      {item.is_paid === 1 && (
        <div className="absolute -top-2 right-2 z-10">
          <div className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">

            <span>Premium</span>
          </div>
        </div>
      )}

      <div className="flex gap-4 mt-2">

        <div className="relative flex-shrink-0">
          <div className="relative h-32 w-24 overflow-hidden rounded-xl border border-gray-200/60 group-hover:border-gray-300 transition-colors">
            <img
              src={item.thumbnail_url || "/placeholder.svg"}
              alt={`${item.title} thumbnail`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            
            <div className={cn(
              "absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1",
              getTypeColor()
            )}>
              {getTypeIcon()}
              <span className="capitalize">{item.type}</span>
            </div>


            {item.type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 text-black fill-current" />
                </div>
              </div>
            )}
          </div>
        </div>


        <div className="min-w-0 flex-1 flex flex-col">

          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg font-semibold text-background line-clamp-2 group-hover:text-gray-700 transition-colors">
              {item.title}
            </h3>
            

            <div
              aria-label={saved ? "Remove from saved" : "Save to bookmarks"}
              className={cn(
                "flex-shrink-0 p-2 rounded-full transition-all duration-300 focus:outline-none",
                "hover:bg-gray-100 active:scale-95",
                isSaving && "opacity-50 cursor-not-allowed"
              )}
              onClick={handleSave}
            >
              <div className={cn(
                "w-5 h-5 transition-all duration-300 ",
                saved 
                  ? "text-white fill-amber-500" 
                  : "text-gray-400 group-hover:text-gray-600"
              )}>
                <svg 
                  fill="currentColor" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  strokeWidth={saved ? 0 : 1}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                </svg>
              </div>
            </div>
          </div>


          <p className="text-sm text-background line-clamp-2 mb-3 leading-4">
            {item.description}
          </p>


          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">

              {item.is_paid === 1 ? (
                <div className="flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 px-3 py-1 rounded-full border border-amber-200">
                  <Lock className="w-3 h-3 text-amber-600" />
                  <span className="text-sm font-semibold text-amber-700">₹{item?.price }</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full border border-green-200">
                  <span className="text-sm font-semibold text-green-700">Free</span>
                </div>
              )}


              {item.views_count && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Eye className="w-3 h-3" />
                  <span>{item.views_count}</span>
                </div>
              )}
            </div>


            {item.user?.name && (
              <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-gray-700 group-hover:bg-gray-200 transition-colors">
                ~{item.user?.name?.slice(0, 20) || ""}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gray-300/50 transition-colors pointer-events-none" />
    </article>
  );
}