import { useGetAstrologersQuery } from "@/store/astrologers/astrologers-api"
import AstrologyServicePage from "../service-page/astrology-service-page"


export default function PalmReadingPage() {

  const {data:topAstrologers}=useGetAstrologersQuery({});

  return (
    <AstrologyServicePage
      title="Palm Reading"
      promo={{
        title: "Palm reading analysis",
        description: "Discover insights about your future through detailed palm reading sessions.",
        insight: "Key insight: Focus on relationships this month",
        iconSrc: "/yoga.png",
      }}
      astrologers={topAstrologers}
    />
  )
}
