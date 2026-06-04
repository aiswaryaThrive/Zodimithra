// import React from "react";
// import ServiceCard from "./ServiceCard";
// import TantricIcon from "../../../../assets/home/tantrichealing.png";
// import CharacterIcon from "../../../../assets/home/characterreading.png";
// import PalmIcon from "../../../../assets/home/palreading.png";
// import AnimatedWrapper from "@/components/common/AnimatedWrapper";


// const services = [
//   { image: TantricIcon, title: "Tantric Healing", bgColor: "#FFD874" ,slug:"tantric-healing"},
//   { image: CharacterIcon, title: "Character Reading", bgColor: "#9EE0F0",slug:"character-reading" },
//   { image: PalmIcon, title: "Palm Reading", bgColor: "#E2F09E" ,slug:"palm-reading"},
// ];

// const ServicesSection: React.FC = () => {


//   return (
//     <div className=" mt-12 z-10">
//       <h2 className="text-white text-[20px]  font-normal mb-6 font-albert">Services</h2>
//       <div className=" gap-4 flex flex-row justify-center ">
//         <AnimatedWrapper>
//         {services.map((service, index) => (
//           <ServiceCard
//             key={index}
//             image={service.image}
//             title={service.title}
//             bgColor={service.bgColor}
//             slug={service.slug}
//           />
//         ))}
//         </AnimatedWrapper>
//       </div>
//     </div>
//   );
// };

// export default ServicesSection;

import React from "react";
import ServiceCard from "./ServiceCard";
import TantricIcon from "../../../../assets/home/tantrichealing.png";
import CharacterIcon from "../../../../assets/home/characterreading.png";
import PalmIcon from "../../../../assets/home/palreading.png";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

const services = [
  { image: TantricIcon, title: "Tantric Healing", bgColor: "#FFD874", slug: "tantric-healing" },
  { image: CharacterIcon, title: "Character Reading", bgColor: "#9EE0F0", slug: "character-reading" },
  { image: PalmIcon, title: "Palm Reading", bgColor: "#E2F09E", slug: "palm-reading" },
];

const ServicesSection: React.FC = () => {
  return (
    <div className="mt-12 z-10">
      <h2 className="text-white text-[20px] font-normal mb-6 font-albert">Services</h2>

      {/* Horizontal scrollable wrapper */}
      <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide snap-x snap-mandatory">
        <AnimatedWrapper>
          {services.map((service, index) => (
            <div key={index} className="flex-shrink-0 snap-start">
              <ServiceCard
                image={service.image}
                title={service.title}
                bgColor={service.bgColor}
                slug={service.slug}
              />
            </div>
          ))}
        </AnimatedWrapper>
      </div>
    </div>
  );
};

export default ServicesSection;
