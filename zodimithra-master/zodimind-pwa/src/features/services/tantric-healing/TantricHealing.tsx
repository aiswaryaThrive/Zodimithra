import { AppBar } from "@/features/common/components/app-bar";
import { FeaturedCard } from "./components/featured-cards";
import { HealerCard } from "./components/healer-card";
import { ChevronRight } from "lucide-react";
import { useGetAstrologersQuery } from "@/store/astrologers/astrologers-api";
import { useNavigate } from "react-router-dom";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function TantricHealingPage() {

const {data}=useGetAstrologersQuery({});
console.log(data);
const navigate=useNavigate();
  return (
    <div className="h-screen overflow-y-scroll pb-32">
      <AppBar title="Tantric Healing" />
      <div className="space-y-6 pb-10 pt-10">
        <FeaturedCard
          iconSrc={"/zumba.png"}
          iconAlt="Tantric healing icon"
          title="Tantric Healing Journey"
          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore."
          className="mt-2"
        />

        <section aria-labelledby="top-healers" className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 id="top-healers" className="text-base font-semibold text-background">
              Top Healers
            </h2>
            <ChevronRight className="text-white" onClick={() => {navigate("/astrologers")}}/>
          </div>
       
          <div className="space-y-4">
               <AnimatedWrapper>
            {data?.data?.map((healer) => (
              <HealerCard
                key={healer.id}
                healer={healer}
              />
            ))}
            </AnimatedWrapper>
          </div>
        </section>
      </div>
    </div>
  )
}
