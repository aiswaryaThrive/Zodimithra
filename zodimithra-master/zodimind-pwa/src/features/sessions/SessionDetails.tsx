import { ArrowLeft, CalendarDays, Clock, UserRound, Star } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { useRateSessionMutation, useGetLiveSessionByIdQuery } from "@/store/sessions/sessions-api"
import { motion } from "framer-motion"
import { toast } from "react-toastify"

type Session = {
    id: string
    title: string
    date: string
    time: string
    mentor: string
    rating: number
    status?: "Live" | "Upcoming" | "Ended"
    cta: string
    description: string
    roomName: string
    password: string
    imageUrl: string
}

export default function SessionDetails() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const [showModal, setShowModal] = useState(false)
    const [userRating, setUserRating] = useState<number>(0)
    const [hoveredRating, setHoveredRating] = useState<number>(0)

    // Fetch session data by ID (refetch on mount to get latest data)
    const { data, isLoading, isError } = useGetLiveSessionByIdQuery(id!, {
        refetchOnMountOrArgChange: true
    })
    const [rateSession, { isLoading: isRatingLoading }] = useRateSessionMutation()

    // Show loading state
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-white text-lg">Loading session details...</div>
            </div>
        )
    }

    // Handle error or missing data
    if (isError || !data?.data) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-4">
                <div className="text-white text-lg">Session not found</div>
                <div
                    onClick={() => navigate("/sessions")}
                    className="px-6 py-2 bg-card text-foreground rounded-lg"
                >
                    Back to Sessions
                </div>
            </div>
        )
    }

    // Extract session data from API response
    const sessionData = data.data

    // Parse scheduled_at to get date and time
    const scheduledDate = new Date(sessionData.scheduled_at)
    const formattedDate = scheduledDate.toISOString().split('T')[0] // YYYY-MM-DD
    const formattedTime = scheduledDate.toTimeString().slice(0, 5) // HH:MM

    const session: Session = {
        id: sessionData.id,
        title: sessionData.title,
        date: formattedDate,
        time: formattedTime,
        mentor: sessionData?.created_by || "Unknown",
        rating: Math.round(parseFloat(sessionData.avg_rating || "0")),
        status: scheduledDate > new Date() ? "Upcoming" : "Live",
        cta: sessionData.is_paid === 1 ? "Join Session" : "Subscribe",
        description: sessionData.description || "No description available.",
        roomName: sessionData.room_name || "",
        password: sessionData.password || "",
        imageUrl: sessionData.thumbnail,
    }

    const { title, date, time, mentor, rating, status, cta, imageUrl, description } = session

    const handleRatingClick = async (selectedRating: number) => {
        setUserRating(selectedRating)
        try {

            await rateSession({
                sessionId: session.id,
                rating: selectedRating,
            }).unwrap()
            toast.success("Thank you for rating this session!")
        } catch (error: any) {
            console.error("Failed to submit rating:", error)
            const errorMessage = error?.data?.message || "Failed to submit rating. Please try again."
            toast.error(errorMessage)
            setUserRating(0)
        }


    }



    const handleJoinSession = () => {
        if (session.cta === "Subscribe") {
            setShowModal(true)
            return
        }

        navigate("/live-session", {
            state: {
                session,
            },
        })
    }

    return (
        <>
            <main className="relative h-screen overflow-y-scroll pb-32">
                {/* Sticky Header */}
                <header className="mb-5 flex items-center justify-between" aria-label="Top navigation">
                    <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#FFFFFF33] text-background" onClick={() => window.history.back()}>
                        <ArrowLeft className="h-[24px] w-[24px]" />
                    </div>

                    <div className="text-[24px] text-white font-[500]">Session Details</div>

                    <div className="w-[48px]" />
                </header>


                <div className="px-3">
                    {/* Session Image */}
                    <div className="w-full h-[300px] overflow-hidden rounded-2xl shadow-[0_2px_3px_rgba(0,0,0,0.5)] mb-6 border border-white/10">
                        <img
                            src={imageUrl || "/yoga.png"}
                            alt={`Preview of ${title}`}
                            className="object-cover w-full h-full"
                        />
                    </div>

                    {/* Session Info Card */}
                    <div className="
  bg-gradient-to-br from-white/15 to-white/5
  rounded-2xl border border-white/20
  p-6 mb-6
  shadow-xl
">

                        {/* Title and Status */}
                        <div className="mb-4">
                            <h1 className="text-xl font-bold text-white mb-3">
                                {title}
                            </h1>
                            {status && (
                                <span
                                    className={cn(
                                        "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap shadow-lg",
                                        status === "Live"
                                            ? "bg-red-600 text-white"
                                            : "bg-blue-600 text-white"
                                    )}
                                >
                                    {status}
                                </span>
                            )}
                        </div>

                        {/* Unified Rating Section */}
                        <div className="mb-6 pb-6 border-b border-white/10">
                            <div className="mb-2">
                                <p className="text-white text-sm font-medium">
                                    {userRating > 0 ? "Your Rating:" : "Rating:"}
                                </p>
                                <p className=" text-xs">
                                    {userRating > 0 ? "Thank you for rating!" : "Tap to rate this session"}
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => {
                                        const starValue = i + 1
                                        const isSelected = userRating > 0 ? userRating >= starValue : rating >= starValue
                                        const isHovered = hoveredRating >= starValue

                                        return (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{
                                                    delay: i * 0.1,
                                                    type: "spring",
                                                    stiffness: 260,
                                                    damping: 20
                                                }}
                                                whileHover={{ scale: 1.2, rotate: 5 }}
                                                whileTap={{
                                                    scale: 0.9,
                                                    rotate: -5,
                                                    transition: { duration: 0.1 }
                                                }}
                                            >
                                                <Star
                                                    // className={cn(
                                                    //     "h-7 w-7 cursor-pointer transition-colors duration-150",
                                                    //     isSelected || isHovered
                                                    //         ? "fill-amber-500 text-amber-500"
                                                    //         : "text-gray-400"
                                                    // )}

                                                    className={cn(
                                                        "h-7 w-7 cursor-pointer transition-colors duration-150",
                                                        isSelected || isHovered
                                                            ? "fill-(--color-chart-4) text-[#FFE39C]"
                                                            : "text-muted-foreground"
                                                    )}

                                                    onClick={() => handleRatingClick(starValue)}
                                                    onMouseEnter={() => setHoveredRating(starValue)}
                                                    onMouseLeave={() => setHoveredRating(0)}
                                                />
                                            </motion.div>
                                        )
                                    })}
                                </div>


                                {!isRatingLoading && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-white text-sm font-medium"
                                    >

                                    </motion.span>
                                )}

                                {isRatingLoading && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-white text-sm ml-2"
                                    >
                                        Submitting...
                                    </motion.span>
                                )}
                            </div>
                        </div>

                        {/* Session Details */}
                        <div className="space-y-4 mb-6 pb-6 border-b border-white/10">
                            <DetailRow
                                icon={<CalendarDays className="h-5 w-5 text-blue-400" />}
                                label="Date"
                                value={date}
                            />
                            <DetailRow
                                icon={<Clock className="h-5 w-5 text-purple-400" />}
                                label="Time"
                                value={time}
                            />
                            <DetailRow
                                icon={<UserRound className="h-5 w-5 text-green-400" />}
                                label="Mentor"
                                value={mentor}
                            />
                        </div>

                        {/* Description Section */}
                        <div className="mb-6 pb-6 border-b border-white/10">
                            <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                <span className="w-1 h-5 bg-blue-500 rounded-full"></span>
                                About this Session
                            </h2>
                            <p className="text-white text-sm leading-relaxed">
                                {description}
                            </p>
                        </div>


                        {/* Action Button */}
                        <div
                            onClick={handleJoinSession}
                            className={cn(
                                "w-full rounded-xl bg-card text-foreground font-semibold text-lg font-albert",
                                "px-6 py-4 text-center cursor-pointer",
                                "hover:bg-card/90 hover:shadow-lg",
                                "transition-all duration-200",
                                "active:scale-[0.98]",
                                "shadow-md"
                            )}
                        >
                            {cta}
                        </div>
                    </div>
                </div>
            </main>

            {/* Subscribe Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 ">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-white/20 rounded-2xl p-8 w-[340px] text-center shadow-2xl">
                        <h2 className="text-2xl font-bold mb-4 text-white">Subscribe Now</h2>
                        <p className="mb-6 text-gray-300">
                            You need to subscribe to access this session.
                        </p>
                        <div
                            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors border border-white/20"
                            onClick={() => setShowModal(false)}
                        >
                            Cancel
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

function DetailRow({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode
    label: string
    value: string
}) {
    return (
        <div className="flex items-center gap-3">
            <span className="text-muted-foreground">{icon}</span>
            <div className="flex-1">
                <p className="text-xs text-gray-300 mb-1">{label}</p>
                <p className="text-white font-medium">{value}</p>
            </div>
        </div>
    )
}
