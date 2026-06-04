import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import type { SubscriptionPlan } from "@/types/subscription/subscription-types"
import { useSubscribeMutation } from "@/store/subscription/subscription-api"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { setSubscription } from "@/store/auth/slice/auth-slice"



export function PlanCard({plan}:{plan:SubscriptionPlan}) {

  const dispatch=useDispatch();
  const [subscribe, { isLoading }] = useSubscribeMutation()

  const auth=useSelector((state)=>state.auth)
  const user_id=auth.user?.id

  const handleSubscribe = async () => {
    try {
      const response = await subscribe({
        plan_id: plan?.id,
        user_id:user_id
      }).unwrap()
      toast.success("Subscribed successfully!");
      if (response?.subscription) {
        dispatch(setSubscription(response.subscription))
      }
      console.log("Subscription success:", response)
    } catch (error) {
      console.error("Subscription error:", error)
      const errorMessage =
      error?.data?.message || "Subscription failed. Please try again.";
  
    toast.error(errorMessage);
    }
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl justify-items-center border-2 transition-all duration-300 bg-[#FFFFFF33]",
        "p-6 sm:p-8",
        "shadow-lg hover:shadow-xl hover:scale-[1.02]",
      )}
      aria-label={`${name} plan`}
    >
      <div className="relative z-10 w-[200px]">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            {plan?.name}
          </h3>
        </div>

        <div className="text-center mb-8">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-foreground">₹ {plan?.price}</span>
          </div>
        </div>
       
        {plan?.articles_limit && (
          <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm text-foreground/80 leading-relaxed">{plan?.articles_limit} free articles</span>
          </div>
        )}

        {plan?.webinars_limit && (
          <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm text-foreground/80 leading-relaxed">{plan?.webinars_limit} free webinars</span>
          </div>
        )}

      {plan?.duration_days && (
          <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm text-foreground/80 leading-relaxed">{plan?.duration_days} days</span>
          </div>
        )}

        <div
          className={cn(
            "w-full rounded-xl py-2.5 text-center font-semibold transition-all duration-300 mt-4",
            "shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 bg-card/60 text-foreground",
          )}
          onClick={handleSubscribe}
        >
          Subscribe
        </div>
      </div>


      <div 
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, hsl(var(--foreground)) 2%, transparent 0%), radial-gradient(circle at 75px 75px, hsl(var(--foreground)) 2%, transparent 0%)`,
          backgroundSize: '100px 100px',
        }}
      />
    </div>
  )
}

export default PlanCard