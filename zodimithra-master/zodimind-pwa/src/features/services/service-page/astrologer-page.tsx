import { useParams } from "react-router-dom"
import AstrologyServicePage from "./astrology-service-page"
import { useGetAstrologersQuery } from "@/store/astrologers/astrologers-api"


export default function AstrologerPage() {
  const { slug } = useParams()

  const serviceData: Record<
    string,
    {
      title: string
      promo: { title: string; description: string; insight: string; iconSrc: string }
    }
  > = {
    "palm-reading": {
      title: "Palm Reading",
      promo: {
        title: "Discover Your Destiny",
        description: "Uncover secrets hidden in your palms for love, career, and life path.",
        insight: "Insight: You’re about to enter a powerful new phase.",
        iconSrc: "/palm.png",
      },
    },
    "character-reading": {
      title: "Character Reading",
      promo: {
        title: "Decode Your Personality",
        description: "Understand your core strengths, weaknesses, and patterns.",
        insight: "Insight: Self-awareness brings transformation.",
        iconSrc: "/meditation.png",
      },
    },
    "tantric-healing": {
      title: "Tantric Healing",
      promo: {
        title: "Unlock Energy Balance",
        description: "Heal through ancient tantric energy and chakra alignment.",
        insight: "Insight: Inner peace fuels outer success.",
        iconSrc: "/tantric.png",
      },
    },
  }

  const data = serviceData[slug || "palm-reading"]  
  const { data: astrologers } = useGetAstrologersQuery({})

  if (!data) return <div>Service not found</div>

  return (
    <AstrologyServicePage
      title={data.title}
      promo={data.promo}
      astrologers={astrologers}
    />
  )
}
