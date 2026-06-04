import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Check, Crown, Star, Zap } from "lucide-react"
import type { SubscriptionPlan } from "@/types/subscription/subscription-types"
import { useSubscribeMutation } from "@/store/subscription/subscription-api"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { setSubscription } from "@/store/auth/slice/auth-slice"

interface PlanCardProps {
  plan: SubscriptionPlan
  isCurrentPlan?: boolean
  delay?: number
}

export function SubscriptionCard({ plan, isCurrentPlan, delay = 0 }: PlanCardProps) {

  const dispatch = useDispatch();
  const [subscribe, { isLoading }] = useSubscribeMutation()
  const auth = useSelector((state) => state.auth)
  const user_id = auth.user?.id



  const handleSubscribe = async () => {
    if (isCurrentPlan) {
      toast.info("You're already subscribed to this plan!")
      return
    }

    try {
      const response = await subscribe({
        plan_id: plan?.id,
        user_id: user_id
      }).unwrap()
      if (response?.subscription) {
        dispatch(setSubscription(response.subscription))
      }
      toast.success("Subscribed successfully!")
    } catch (error) {
      const errorMessage = error?.data?.message || "Subscription failed. Please try again."
      toast.error(errorMessage)
    }
  }

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'premium': return <Crown className="w-5 h-5" />
      case 'pro': return <Zap className="w-5 h-5" />
      default: return <Star className="w-5 h-5" />
    }
  }

  const getPlanGradient = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'premium': return "from-purple-500 to-pink-500"
      case 'pro': return "from-blue-500 to-cyan-500"
      default: return "from-gray-500 to-slate-600"
    }
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border-2 transition-all duration-500 bg-[#FFFFFF33] backdrop-blur-sm",
        "p-8 h-full flex flex-col",
        "shadow-lg hover:shadow-2xl hover:scale-[1.02]",
        isCurrentPlan
          ? "border-green-500 ring-2 ring-green-500/20"
          : "border-gray-200/60 hover:border-gray-300",
        "group"
      )}
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`${plan.name} plan`}
    >

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, currentColor 2%, transparent 0%), radial-gradient(circle at 75px 75px, currentColor 2%, transparent 0%)`,
          backgroundSize: '100px 100px',
        }}
      />


      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-xl bg-gradient-to-r",
            getPlanGradient(plan.name)
          )}>
            {getPlanIcon(plan.name)}
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {plan.name}
          </h3>
        </div>

        {isCurrentPlan && (
          <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
            Current
          </span>
        )}
      </div>

      <div className="text-center mb-8">
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            ₹{plan.price}
          </span>
          {plan.duration_days && (
            <span className="text-gray-500 text-sm">
              /{plan.duration_days} days
            </span>
          )}
        </div>
      </div>

      <div className="space-y-4 mb-8 flex-1">
        {plan.articles_limit && (
          <div className="flex items-center gap-4 p-3 rounded-lg bg-blue-50/50 group-hover:bg-blue-50/70 transition-colors">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
              <Check className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-gray-900">{plan.articles_limit} free articles</span>
            </div>
          </div>
        )}

        {plan.webinars_limit && (
          <div className="flex items-center gap-4 p-3 rounded-lg bg-green-50/50 group-hover:bg-green-50/70 transition-colors">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
              <Check className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-gray-900">{plan.webinars_limit} free webinars</span>
            </div>
          </div>
        )}

        {plan.duration_days && (
          <div className="flex items-center gap-4 p-3 rounded-lg bg-purple-50/50 group-hover:bg-purple-50/70 transition-colors">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
              <Check className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-gray-900">{plan.duration_days} days access</span>
            </div>
          </div>
        )}
      </div>

      <Button
        onClick={handleSubscribe}
        disabled={isLoading || isCurrentPlan}
        className={cn(
          "w-full rounded-xl py-3 text-base font-semibold transition-all duration-300",
          "shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
          "bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600",
          "text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
          isCurrentPlan && "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-500 hover:to-green-600"
        )}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Processing...
          </div>
        ) : isCurrentPlan ? (
          "Current Plan"
        ) : (
          "Subscribe Now"
        )}
      </Button>
    </div>
  )
}

export default SubscriptionCard