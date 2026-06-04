import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import PlanCard from "@/features/home/components/home/plan-card";
import { useGetSubscriptionPlansQuery } from "@/store/subscription/subscription-api";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Plans: React.FC = () => {

  const { data } = useGetSubscriptionPlansQuery();
  const navigate = useNavigate();


  return (
    <div className="mt-12 z-10">
      <div className="flex justify-between" onClick={() => navigate("/plans")}>
        <h2 className="text-white text-[20px] font-normal mb-6 font-albert">Subscription Plans</h2>
        <ChevronRight className="text-white w-6 h-6 cursor-pointer" />
      </div>

      <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide snap-x snap-mandatory">
        <AnimatedWrapper>
          {data?.plans?.map((plan, index) => (
            <div key={index} className="flex  snap-start">
              <PlanCard
                plan={plan}
              />
            </div>
          ))}
        </AnimatedWrapper>
      </div>
    </div>
  );
};

export default Plans;