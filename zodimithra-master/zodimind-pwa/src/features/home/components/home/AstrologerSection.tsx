import React from "react";
import AstrologerCard from "./AstrologerCard";
// import astrologer1 from "../../../../assets/home/astrologer1.png";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import { useGetOnlineAstrologersQuery } from "@/store/chat/api/astrologersApi";



const AstrologerSection: React.FC = () => {
  const { data: astrologers } = useGetOnlineAstrologersQuery();

  const navigate = useNavigate();

  return (

    <div className="mt-12 z-10" onClick={() => navigate("/astrologers")}>

      <div className="flex items-center justify-between mb-6" >
        <h2 className="text-white text-[20px] font-albert font-normal">
          Astrologers
        </h2>
        <ChevronRight className="text-white w-6 h-6 cursor-pointer" />
      </div>


      <div
        className="flex space-x-6 overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: "none" }}
      >
        <AnimatedWrapper>
          {astrologers?.data?.map((astro, index) => (
            <AstrologerCard key={index} astro={astro} />
          ))}
        </AnimatedWrapper>

      </div>
    </div>
  );
};

export default AstrologerSection;
