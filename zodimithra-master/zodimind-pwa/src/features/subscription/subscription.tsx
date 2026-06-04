// subscription/page.tsx
import AnimatedWrapper from "@/components/common/AnimatedWrapper"
import { AppBar } from "../common/components/app-bar"
import { useGetSubscriptionPlansQuery } from "@/store/subscription/subscription-api"
import { useSelector } from "react-redux"
import SubscriptionCard from "./components/subscription-card"
import CurrentPlanCard from "./components/current-plan-card"

export default function SubscriptionPage() {
  const { data } = useGetSubscriptionPlansQuery()
  const auth = useSelector((state) => state.auth)
  const currentSubscription = data?.current_plan

  return (
    <main className="h-screen overflow-y-scroll pb-32 bg-[#FFFFF33]">
      <div className="px-4 pb-24 pt-6 max-w-7xl mx-auto">
        <AppBar title="Subscription Plans" />

        {/* Current Plan Section */}
        {currentSubscription && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Your Current Plan
            </h2>
            <AnimatedWrapper>
              <CurrentPlanCard subscription={currentSubscription} />
            </AnimatedWrapper>
          </section>
        )}
        {console.log(data)}

        {/* Available Plans Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Available Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatedWrapper>
              {data?.plans?.map((plan, index) => (
                <SubscriptionCard
                  key={plan.id}
                  plan={plan}
                  isCurrentPlan={currentSubscription?.id === plan.id}
                  delay={index * 100}
                />
              ))}
            </AnimatedWrapper>
          </div>
        </section>
      </div>
    </main>
  )
}