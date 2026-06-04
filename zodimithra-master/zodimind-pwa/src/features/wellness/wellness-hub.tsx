// wellness/page.tsx
import { useMemo, useState, useEffect, useRef } from "react"
import { AppBar } from "../common/components/app-bar"
import { FeaturedCard } from "./components/featured-card"
import { FilterChips, type FilterKey } from "./components/filter-chips"
import { WellnessCard, type WellnessItem } from "./components/wellness-card"
import { PaymentModal } from "./components/payment-modal"
import { useGetContentQuery } from "@/store/contents/content-api"
import AnimatedWrapper from "@/components/common/AnimatedWrapper"
import { useNavigate } from "react-router-dom"

export default function WellnessPage() {

  const navigate=useNavigate()
  const [filter, setFilter] = useState<FilterKey>("all")
  const [selectedPaidItem, setSelectedPaidItem] = useState<WellnessItem | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const { data } = useGetContentQuery({})
  const contents = data?.data || []

  // 🔹 Auto-slide ref
  const sliderRef = useRef<HTMLDivElement>(null)

  // 🔹 Get 5 random or recent featured items
  const featured = useMemo(() => {
    if (!contents.length) return []
    const shuffled = [...contents].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, 5)
  }, [contents])

  // 🔹 Filter logic for list below
  const filtered = useMemo(() => {
    if (filter === "all") return contents
    if (filter === "premium") return contents.filter(c => c.is_paid === 1)
    if (filter === "free") return contents.filter(c => c.is_paid === 0)
    if (filter === "recent")
      return [...contents].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
    return contents
  }, [filter, contents])

  const handleCardClick = (item: WellnessItem) => {
    if (item.is_paid === 1) {
      setSelectedPaidItem(item)
      setShowPaymentModal(true)
    } else {
      navigate(`/content/${item.id}`, { state: { item } })
    }
  }

  const handlePaymentConfirm = () => {
    if (selectedPaidItem) {
      // Navigate to content after payment confirmation
      navigate(`/content/${selectedPaidItem.id}`, { state: { item: selectedPaidItem } })
      setShowPaymentModal(false)
      setSelectedPaidItem(null)
    }
  }

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const scrollInterval = setInterval(() => {
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
        slider.scrollTo({ left: 0, behavior: "smooth" })
      } else {
        slider.scrollBy({ left: 450, behavior: "smooth" })
      }
    }, 3000)

    return () => clearInterval(scrollInterval)
  }, [featured])

  return (
    <div className="h-screen overflow-y-scroll bg-[#FFFFF33] pb-32">
      <AppBar title="Wellness Hub" />

      {/* 🌟 Featured Section */}
      <section aria-labelledby="recommended-title" className="mt-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 id="recommended-title" className="text-xl font-bold text-gray-900">
            Recommended for you
          </h2>
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse" />
        </div>

        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar pb-4"
          style={{ scrollbarWidth: "none" }}
        >
          {featured.map((item, index) => (
            <div key={item.id} className="flex-shrink-0 w-80">
              <FeaturedCard 
                item={item} 
                delay={index * 100}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 🧿 Filters */}
      <section aria-labelledby="filters-title" className="mt-8 px-4">
        <FilterChips value={filter} onChange={setFilter} />
      </section>

      {/* 🧘‍♀️ Wellness List */}
      <section aria-labelledby="list-title" className="mt-6 px-4 space-y-6">
        <AnimatedWrapper>
          {filtered?.map((item: WellnessItem, index: number) => (
            <WellnessCard 
              key={item.id} 
              item={item} 
              onCardClick={handleCardClick}
              delay={index * 50}
            />
          ))}
        </AnimatedWrapper>
        
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <p className="text-gray-500 text-lg">No content found</p>
            <p className="text-gray-400 text-sm mt-2">Try changing your filters</p>
          </div>
        )}
      </section>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onConfirm={handlePaymentConfirm}
        item={selectedPaidItem}
      />
    </div>
  )
}