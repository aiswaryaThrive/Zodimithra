import React from "react";

interface AstrologerProps {
  image: string;
  name: string;
  description: string;
}

const Astrologer: React.FC<AstrologerProps> = () => {
  return (
    <div className="bg-white/20 border border-white/20   rounded-[30px] p-4 mb-4 flex flex-col items-center w-[180px] flex-shrink-0">

    </div>  
  );
};

export default Astrologer;
