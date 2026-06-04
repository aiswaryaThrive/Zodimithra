"use client"

import { useEffect, useState } from "react"
import { NotificationsItem } from "./notification-item"
import type { FilterType } from "./notification-filter"
import { motion } from "framer-motion"


type Row = {
  id: string
  kind: "message" | "reminder" | "session" | "task"
  title: string
  preview: string
  time: string
  unread?: boolean
  avatar: string
}

export default function NotificationsList() {
  const [filter, setFilter] = useState<FilterType>("All")

  useEffect(() => {
    const handler = (e: Event) => {
      const next = (e as CustomEvent<FilterType>).detail
      setFilter(next)
    }
    window.addEventListener("notifications:filter", handler as EventListener)
    return () => window.removeEventListener("notifications:filter", handler as EventListener)
  }, [])



  const filtered = [];

  return (
    <div className="overflow-hidden rounded-xl ">
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center h-[500px] text-center px-6"
        >
          <motion.div
            animate={{
              rotate: [0, -15, 15, -15, 15, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </motion.div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No Notifications
          </h3>
          <p className="text-white/60 text-sm max-w-xs">
            You're all caught up! New notifications will appear here.
          </p>
        </motion.div>
      ) : (
        filtered?.map((row, i) => (
          <div key={row.id}>
            <NotificationsItem
              title={row.title}
              preview={row.preview}
              time={row.time}
              unread={row.unread}
              avatar={row.avatar}
              className="px-4"
            />
            {i < filtered.length - 1 && <hr className="mx-4 border-t border-border" />}
          </div>
        ))
      )}
    </div>
  )
}
