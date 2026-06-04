import { useEffect, useState } from "react"
import { AppBar } from "../common/components/app-bar"
import ContentCard, { type ContentItem } from "./components/content-card"
import SegmentedTabs from "./components/segmented-tabs"
import { HistoryCard } from "./components/history-card"
import { useGetSavedContentsQuery } from "@/store/contents/content-api"
import { AnimatePresence, motion } from "framer-motion"
import AnimatedWrapper from "@/components/common/AnimatedWrapper"

const historyItems: any[] = []

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState("Saved")
  const { data: savedItems, refetch } = useGetSavedContentsQuery({})

  // direction helps to know which side to slide from
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    if (activeTab === "Saved") {
      refetch()
    }
  }, [activeTab])

  const handleTabChange = (tab: string) => {
    setDirection(tab === "Saved" ? -1 : 1)
    setActiveTab(tab)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction * 300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: -direction * 300,
      opacity: 0,
    }),
  }

  return (
    <main>
      <AppBar title="Library" />

      <section className="px-4">
        <SegmentedTabs
          tabs={["Saved", "History"]}
          defaultTab="Saved"
          className="mb-4"
          onChange={handleTabChange}
        />

        <div className="relative h-[600px]">
          <AnimatePresence custom={direction} mode="wait">
            {activeTab === "Saved" && (
              <motion.div
                key="saved"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.3 }}
                className="absolute w-full top-0 left-0"
              >
                <div className="space-y-4 pb-8">
                  {savedItems && savedItems.length > 0 ? (
                    savedItems.map((it) => (
                      <AnimatedWrapper key={it.id}>
                        <ContentCard item={it} refetchSaved={refetch} />
                      </AnimatedWrapper>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center justify-center h-[500px] text-center px-6"
                    >
                      <motion.div
                        animate={{
                          y: [0, -20, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="mb-6"
                      >
                        <svg
                          className="w-24 h-24 text-white/30"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                          />
                        </svg>
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        No Saved Items
                      </h3>
                      <p className="text-white/60 text-sm max-w-xs">
                        Start saving your favorite articles and content to access them here anytime.
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "History" && (
              <motion.div
                key="history"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.3 }}
                className="absolute w-full top-0 left-0"
              >
                <div className="space-y-4 pb-8">
                  {historyItems && historyItems.length > 0 ? (
                    historyItems.map((it) => (
                      <HistoryCard key={it.id} item={it} />
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center justify-center h-[500px] text-center px-6"
                    >
                      <motion.div
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="mb-6"
                      >
                        <svg
                          className="w-24 h-24 text-white/30"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        No History Yet
                      </h3>
                      <p className="text-white/60 text-sm max-w-xs">
                        Your reading history will appear here as you explore content.
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}
