import React from "react";
import ArticleCard from "./ArticleCard";

import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetContentQuery } from "@/store/contents/content-api";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
const ArticlesSection: React.FC = () => {


  const { data } = useGetContentQuery({})
  const contents = data?.data
  const articles = contents?.filter(item => item.type === "article");

  const navigate = useNavigate();
  return (
    <div className="mt-12 z-10">
      <div className="flex items-center justify-between mb-6" onClick={() => navigate("/wellness")}>
        <h2 className="text-white text-[20px] font-albert font-normal">
          Articles
        </h2>
        <ChevronRight className="text-white w-6 h-6 cursor-pointer" />
      </div>

      <div
        className="space-y-6 overflow-y-auto max-h-[600px] md:flex flew-wrap md:gap-3 scrollbar-hide"
        style={{ scrollbarWidth: "none" }}
      >
        <AnimatedWrapper>
          {articles?.map((item, index) => (
            <ArticleCard key={index} item={item} />
          ))}
        </AnimatedWrapper>
      </div>
    </div>
  );
};

export default ArticlesSection;
