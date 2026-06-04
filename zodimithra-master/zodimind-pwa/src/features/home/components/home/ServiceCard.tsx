// import AnimatedWrapper from "@/components/common/AnimatedWrapper";
// import React from "react";
// import { useNavigate } from "react-router-dom";

// interface ServiceCardProps {
//   image: string;
//   title: string;
//   bgColor?: string;
//   slug:string
// }

// const ServiceCard: React.FC<ServiceCardProps> = ({ image, title, bgColor, slug }) => {
//   const titleParts = title.split(" ");
//   const navigate = useNavigate();

//   return (

//     <div
//       className="flex flex-col items-center justify-between rounded-[20px] overflow-hidden "
//       style={{
//         width: "123px",
//         height: "180px",
//         background:
//           " rgba(255,255,255,0.2)",
//       }}
//       onClick={() => navigate(`/${slug}`)}
//     >
//       {/* Top image section */}
//       <div className="flex bg-transparent p-1">
//         <img
//           src={image}
//           alt={title}
//           className="object-cover rounded-t-[16px]"
//           style={{ backgroundColor: bgColor || "white" }}
//         />
//       </div>

//       {/* Title */}
//       <div className="flex flex-col items-center justify-center w-full h-[35%] bg-transparent px-1">
//         {titleParts.map((part, index) => (
//           <p
//             key={index}
//             className="text-white text-[14px] font-normal text-center font-albert leading-tight"
//           >
//             {part}
//           </p>
//         ))}
//       </div>
//     </div>

//   );
// };



// export default ServiceCard;


import React from "react";
import { useNavigate } from "react-router-dom";

interface ServiceCardProps {
  image: string;
  title: string;
  bgColor?: string;
  slug: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ image, title, bgColor, slug }) => {
  const titleParts = title.split(" ");
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col items-center justify-between rounded-2xl overflow-hidden cursor-pointer w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] h-[180px] sm:h-[200px] md:h-[220px] bg-white/20"
      onClick={() => navigate(`/${slug}`)}
    >
      {/* Top image section */}
      <div className="w-full h-[65%] flex items-center justify-center p-2">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain rounded-t-xl"
          style={{ backgroundColor: bgColor || "transparent" }}
        />
      </div>

      {/* Title */}
      <div className="flex flex-col items-center justify-center w-full h-[35%] px-1">
        {titleParts.map((part, index) => (
          <p
            key={index}
            className="text-white text-[12px] sm:text-[14px] md:text-[15px] text-center font-albert leading-tight"
          >
            {part}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ServiceCard;
