import { ChevronRight } from "lucide-react"
import { AppBar } from "../../common/components/app-bar"
import type { Astrologer } from "../palm-reading/components/astrologer-card"
import PromoCard from "../palm-reading/components/promo-card"
import AstrologerCard from "../palm-reading/components/astrologer-card"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import AnimatedWrapper from "@/components/common/AnimatedWrapper"



type AstrologyServicePageProps = {
  title: string
  promo: {
    title: string
    description: string
    insight: string
    iconSrc: string
  }
  astrologers: Astrologer[]
}

export default function AstrologyServicePage({
  title,
  promo,
  astrologers,
}: AstrologyServicePageProps) {

  const navigate=useNavigate()
  return (
    <div className="h-screen overflow-y-scroll pb-32">
      <AppBar title={title} />
      <div>
        <div className="pt-3">
           <div
    onClick={() => toast("This feature will be available soon!")}
    className="cursor-pointer"
  >
    <PromoCard
      title={promo.title}
      description={promo.description}
      insight={promo.insight}
      iconSrc={promo.iconSrc}
    />
  </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-background font-semibold">Top Astrologers</h2>
          <span
            role="button"
            tabIndex={0}
            className="text-sm text-muted-foreground underline-offset-4 hover:underline focus:underline flex items-center"
            aria-label="View all astrologers"
          >
            <ChevronRight className="text-background" onClick={()=>{ navigate('/astrologers')}}/>
          </span>
        </div>

        <div className="mt-3 space-y-4">
         <AnimatedWrapper>


          {astrologers?.data?.map((a) => (
            <AstrologerCard key={a.id} astrologer={a} />
          ))}
         </AnimatedWrapper>




        </div>
      </div>
    </div>
  )
}
