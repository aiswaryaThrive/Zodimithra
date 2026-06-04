import { useState } from "react"
import { cn } from "@/lib/utils"
import { PackageCard } from "./components/PackageCard"
import { useParams, useNavigate } from "react-router-dom"
import { useGetAstrologerQuery } from "@/store/astrologers/astrologers-api"
import { AppBar } from "../common/components/app-bar"
import { Star } from "lucide-react"
import type { Specialization } from "@/types/home/astrologer"
import { ChatRequestModal } from "@/features/chat/components/ChatRequestModal"

const packages = [
  {
    id: "meditation",
    title: "Meditation Class",
    priceINR: 2500,
    sessionsCount: 8,
    validityDays: 30,
    rating: 4,
    imageUrl: "meditation.png",
  },
  {
    id: "yoga",
    title: "Yoga Class",
    priceINR: 2500,
    sessionsCount: 8,
    validityDays: 30,
    rating: 5,
    imageUrl: "yoga.png",
  },
]

const filters = ["All", "Latest", "Wellness"] as const
type Filter = (typeof filters)[number]

export default function AstrologerProfilePage() {
  const [active, setActive] = useState<Filter>("All")
  const [isChatModalOpen, setIsChatModalOpen] = useState(false)
  const { id } = useParams();
  const navigate = useNavigate();

  const { data } = useGetAstrologerQuery(id)

  const handleChatRequest = () => {
    // This would be called when the user confirms the chat request
    // For now, we'll just navigate to the chat page
    if (data?.id) {
      navigate(`/chat/${data.id}`)
    }
  }

  if (!data) {
    return (
      <div className="h-screen overflow-y-auto pb-32" style={{ scrollbarWidth: "none" }}>
        <AppBar title="Astrologer Profile" />
        <div className="flex justify-center items-center h-64">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen overflow-y-auto pb-32" style={{ scrollbarWidth: "none" }}>
      <AppBar title="Astrologer Profile" />

      {/* Profile Card */}
      <div className="mb-4 rounded-2xl border border-border/70 bg-[#FFFFFF33] p-4 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-2xl border border-border/60">
            <img
              src={data?.user?.image || "user.png"}
              alt="Astrologer portrait"
              sizes="88px"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-background">{data?.user?.name}</h2>
            <p className="mt-0.5 text-sm text-background">{data?.specializations?.map((s: Specialization) => s.name).join(" • ")}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80  px-3 py-1 text-xs">
                <div className="flex items-center gap-1" aria-label={`${data?.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < (data?.rating || 0) ? "fill-(--color-chart-4) text-[#FFE39C]" : "text-muted-foreground",
                      )}
                    />
                  ))}
                </div>
                <span className="font-medium text-background">{data?.rating}/5</span>
              </span>

              <span className="inline-flex items-center rounded-full px-3 py-1 text-xs text-background">
                ₹{data?.price_per_minute}/ min
              </span>
            </div>
          </div>
        </div>

        {/* Chat Button */}
        <div className="mt-4 ">
          <div
            onClick={() => setIsChatModalOpen(true)}
            className="w-full bg-red rounded-2xl bg-primary px-4 py-3 text-center text-white font-medium hover:bg-primary/90 transition"
          >
            Request Chat Session
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4 rounded-2xl border border-border/70 bg-[#FFFFFF33] p-4">
          <h3 className="text-background font-semibold">Bio</h3>
          <p className="mt-2 text-sm leading-4 text-background">
            {data?.bio}
          </p>
        </div>
      </div>

      {/* Available Packages */}
      <section aria-label="Available Packages">
        <h3 className="mb-3 text-lg font-semibold text-background">Available Packages</h3>

        <div className="mb-4 flex gap-2">
          {filters.map((f) => {
            const selected = f === active
            return (
              <div
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "rounded-full px-4 py-0.5",
                  selected ? "bg-card text-foreground" : "bg-[#FFFFFF33] text-background border rounded-full ",
                )}
                aria-pressed={selected}
              >
                {f}
              </div>
            )
          })}
        </div>

        <div className="grid gap-4">
          {packages.map((p) => (
            console.log(p),
            <PackageCard key={p.id} item={p} />
          ))}
        </div>
      </section>

      {/* Chat Request Modal */}
      {data && (
        <ChatRequestModal
          isOpen={isChatModalOpen}
          onClose={() => setIsChatModalOpen(false)}
          astrologer={data}
          onConfirm={handleChatRequest}
        />
      )}
    </div>
  )
}