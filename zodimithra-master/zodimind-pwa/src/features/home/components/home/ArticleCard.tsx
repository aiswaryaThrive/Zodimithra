import React, { useState } from "react";
import Bookmarked from "../../../../assets/home/saved.png";
import Bookmark from "../../../../assets/common/bookmark.png";
import { useNavigate } from "react-router-dom";
import { useSaveContentsMutation } from "@/store/contents/content-api";

interface ArticleCardProps {
  title: string;
  dateRange: string;
  description: string;
  author: string;
  imageUrl: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ item}) => {
  const [saved, setSaved] = useState(item.is_saved || false);
  const [saveContent] = useSaveContentsMutation();

  const handleSave = async () => {
    try {
      const result = await saveContent(item.id).unwrap();
      console.log(result);
      
      setSaved(result.saved); 
    } catch (error) {
      console.error("Failed to toggle save:", error);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="relative bg-white/20 backdrop-blur-lg p-4 rounded-2xl text-white flex flex-col space-y-4 w-full max-w-md border border-white/50" onClick={()=> navigate(`/content/${item?.id}`, { state: { item } })}>
      <div className="absolute top-3 right-3 p-2 rounded-full" onClick={(e) => {e.stopPropagation(); handleSave() }}>
        <img src={saved ? Bookmarked : Bookmark} alt=""  className="w-6 h-6"/>
      </div>

      <div className="flex items-start space-x-4">
        <img
          src={item?.thumbnail_url}
          alt={item?.title}
          className="w-28 h-37 rounded-xl object-cover bg-pink-200"
        />
        <div className="flex-1">
          <h3 className="text-[18px] font-albert font-normal">{item?.title}</h3>

          <p
            className="text-sm mt-2 font-albert font-normal"
            style={{
              letterSpacing: "-1px",
              lineHeight: "16px",
            }}
          >
            {item?.description}
          </p>
          <p
            className="text-sm mt-2 font-albert font-normal text-right italic"
          >
            {`- ${item?.user?.name}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
