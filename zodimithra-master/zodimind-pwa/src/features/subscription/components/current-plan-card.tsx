import { cn } from "@/lib/utils"
import { Calendar, FileText, Video, Crown } from "lucide-react"
import { useSelector } from "react-redux"

interface CurrentPlanCardProps {
  subscription: {
    plan_id: string
    plan_name: string
    start_date: string
    end_date: string
    articles_viewed: number
    articles_limit: number
    webinars_attended: number
    webinars_limit: number
    status: string
  }
}

export function CurrentPlanCard({ subscription }: CurrentPlanCardProps) {

  const plan = useSelector((state) => state.auth.user.subscription)
  const articlesLeft = subscription.articles_limit - subscription.articles_viewed
  const webinarsLeft = subscription.webinars_limit - subscription.webinars_attended


  const getDaysLeft = () => {
    const endDate = new Date(plan.end_date)
    const today = new Date()
    const diffTime = endDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  const daysLeft = getDaysLeft()

  const getProgressColor = (percentage: number) => {
    if (percentage > 75) return "bg-red-500"
    if (percentage > 50) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.min(100, (used / limit) * 100)
  }

  const articlesPercentage = getUsagePercentage(subscription.articles_viewed, subscription.articles_limit)
  const webinarsPercentage = getUsagePercentage(subscription.webinars_attended, subscription.webinars_limit)

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50/50 p-8 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600">
            <Crown className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{subscription.plan_name}</h3>
            <p className="text-green-600 font-medium">Active Plan</p>
          </div>
        </div>
        <div className=" ">
          <div className="flex flex-col items-end">
            <div className="px-3 py-1 bg-green-100 w-fit text-green-800 rounded-full text-sm font-medium">
              {plan.status}
            </div>
            <p className="text-sm text-gray-500 mt-1 flex text-right">{daysLeft} days remaining</p>

          </div>
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Articles Usage */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-900">Articles</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{articlesLeft} articles left</span>
              <span className="text-gray-900">{subscription.articles_viewed}/{subscription.articles_limit} used</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={cn("h-2 rounded-full transition-all duration-500", getProgressColor(articlesPercentage))}
                style={{ width: `${articlesPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Webinars Usage */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Video className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-gray-900">Webinars</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{webinarsLeft} webinars left</span>
              <span className="text-gray-900">{subscription.webinars_attended}/{subscription.webinars_limit} used</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={cn("h-2 rounded-full transition-all duration-500", getProgressColor(webinarsPercentage))}
                style={{ width: `${webinarsPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Validity Period */}
      <div className="flex items-center justify-center gap-2 p-4 bg-white/50 rounded-xl border border-green-200/50">
        <Calendar className="w-4 h-4 text-green-600" />
        <span className="text-sm text-gray-600">
          Valid until: {new Date(plan.end_date).toLocaleDateString()}
        </span>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-200/20 to-transparent rounded-full -translate-y-16 translate-x-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-200/20 to-transparent rounded-full translate-y-12 -translate-x-12" />
    </div>
  )
}

export default CurrentPlanCard