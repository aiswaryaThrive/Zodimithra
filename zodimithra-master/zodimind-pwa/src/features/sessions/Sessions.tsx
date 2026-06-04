import { ArrowLeft, SlidersHorizontal } from "lucide-react"
import { useGetAllLiveSessionsQuery } from "@/store/sessions/sessions-api"
import AnimatedWrapper from "@/components/common/AnimatedWrapper"
import { useState } from "react"
import { SessionCard } from "./components/session-card"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

/* -------------------- STATUS CALCULATION -------------------- */
const getSessionStatus = (
  date: string,
  time: string,
  duration: number
): "Upcoming" | "Live" | "Completed" => {
  const [year, month, day] = date.split("-").map(Number)
  const [hour, minute] = time.split(":").map(Number)

  const start = new Date(year, month - 1, day, hour, minute)
  const end = new Date(start.getTime() + duration * 60 * 1000)
  const now = new Date()

  if (now < start) return "Upcoming"
  if (now >= start && now <= end) return "Live"
  return "Completed"
}

/* -------------------- HIDE OLD SESSIONS -------------------- */
const shouldHideSession = (
  date: string,
  time: string,
  duration: number
): boolean => {
  const [year, month, day] = date.split("-").map(Number)
  const [hour, minute] = time.split(":").map(Number)

  const start = new Date(year, month - 1, day, hour, minute)
  const end = new Date(start.getTime() + duration * 60 * 1000)
  const now = new Date()

  // hide if ended more than 24h ago
  return now.getTime() - end.getTime() > 24 * 60 * 60 * 1000
}

export default function Sessions() {
  const [showFilters, setShowFilters] = useState(false)
  const [activeFilter, setActiveFilter] = useState<
    "All" | "Upcoming" | "Live" | "Completed"
  >("All")

  const { data, isLoading } = useGetAllLiveSessionsQuery({})

  /* -------------------- BUILD SESSION LIST -------------------- */
  const sessions =
    data?.data
      ?.map((s: any) => {
        const status = getSessionStatus(s.date, s.time, s.duration)

        return {
          id: s.id,
          title: s.title,
          date: s.date,
          time: s.time,
          mentor: s.created_by,
          rating: Math.round(parseFloat(s.average_rating || "0")),
          status,
          description: s.description,
          roomName: s.room_name,
          password: s.password,
          imageUrl: s.thumbnail || "/yoga.png",
          duration: s.duration,
          is_paid: s.is_paid,
          cta:
            status === "Live"
              ? "Join Session"
              : status === "Upcoming"
                ? s.is_paid
                  ? "Join Session"
                  : "Subscribe"
                : "Session Ended",
        }
      })
      // hide very old completed sessions
      .filter(
        (s: any) => !shouldHideSession(s.date, s.time, s.duration)
      )
      // APPLY FILTER
      .filter((s: any) => {
        if (activeFilter === "All") return true
        return s.status === activeFilter
      }) || []

  /* -------------------- UI -------------------- */
  return (
    <main className="relative h-screen overflow-y-scroll pb-32">
      {/* Header */}
      <header className="mb-5 flex items-center justify-between">
        <div
          className="inline-flex items-center justify-center p-3 rounded-full bg-[#FFFFFF33]"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-6 w-6 text-white" />
        </div>

        <div className="text-[32px] text-white font-[400]">Sessions</div>

        <div
          className="inline-flex items-center justify-center p-3 rounded-full bg-[#FFFFFF33]"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="h-5 w-5 text-white" />
        </div>
      </header>

      {/* Filters */}
      {showFilters && (
        <div className="flex gap-2 mb-4">
          {["All", "Upcoming", "Live", "Completed"].map((filter) => (
            <motion.div
              key={filter}
              onClick={() =>
                setActiveFilter(filter as typeof activeFilter)
              }
              className={cn(
                "px-4 py-2 rounded-full text-sm   border border-white/20",
                activeFilter === filter
                  ? "bg-white text-black"
                  : "bg-white/10 text-white "
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              layout
            >
              {filter}
            </motion.div>
          ))}
        </div>
      )}

      {/* Cards */}
      <section className="flex flex-col gap-4">
        <AnimatedWrapper>
          {isLoading && (
            <p className="text-white/60 text-center">Loading sessions…</p>
          )}

          {!isLoading && sessions.length === 0 && (
            <p className="text-white/60 text-center">
              No sessions found
            </p>
          )}

          {sessions.map((session: any) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </AnimatedWrapper>
      </section>
    </main>
  )
}
