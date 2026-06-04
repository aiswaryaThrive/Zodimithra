"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CustomCalendarProps {
  selected?: Date
  onSelect?: (date: Date) => void
  className?: string
  // Legacy props for backward compatibility
  mode?: string
  captionLayout?: string
  navLayout?: string
  startMonth?: Date
  endMonth?: Date
  fixedWeeks?: boolean
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

export function CustomCalendar({
  selected,
  onSelect,
  className,
}: CustomCalendarProps) {
  const [currentDate, setCurrentDate] = React.useState(selected || new Date())
  const [showMonthPicker, setShowMonthPicker] = React.useState(false)
  const [showYearPicker, setShowYearPicker] = React.useState(false)

  const currentYear = currentDate.getFullYear()
  const yearRange = Array.from({ length: 101 }, (_, i) => currentYear - 90 + i) // Increased range for birth dates

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: { date: Date; isCurrentMonth: boolean }[] = []

    // Previous month days
    const prevMonth = new Date(year, month, 0)
    const prevMonthDays = prevMonth.getDate()
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthDays - i),
        isCurrentMonth: false,
      })
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true,
      })
    }

    // Next month days
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false,
      })
    }

    return days
  }

  const days = getDaysInMonth(currentDate)

  const goToPreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    )
  }

  const goToNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    )
  }

  const handleMonthSelect = (monthIndex: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), monthIndex, 1))
    setShowMonthPicker(false)
  }

  const handleYearSelect = (year: number) => {
    setCurrentDate(new Date(year, currentDate.getMonth(), 1))
    setShowYearPicker(false)
  }

  const isSelected = (date: Date) => {
    if (!selected) return false
    return (
      date.getDate() === selected.getDate() &&
      date.getMonth() === selected.getMonth() &&
      date.getFullYear() === selected.getFullYear()
    )
  }

  const handleDateClick = (date: Date) => {
    onSelect?.(date)
  }

  const currentMonth = currentDate.toLocaleString("default", { month: "long" })

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowMonthPicker(false)
      setShowYearPicker(false)
    }
    if (showMonthPicker || showYearPicker) {
      document.addEventListener("click", handleClickOutside)
      return () => document.removeEventListener("click", handleClickOutside)
    }
  }, [showMonthPicker, showYearPicker])

  return (
    <div
      className={cn(
        "w-[300px] rounded-[24px] bg-[#EBEBEB] p-5 text-[#20120C] shadow-[0_10px_30px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={goToPreviousMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#A1A1A1] transition-colors hover:bg-black/5 hover:text-[#20120C]"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
        </button>

        <div className="flex items-center gap-1.5">
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowMonthPicker(!showMonthPicker)
                setShowYearPicker(false)
              }}
              className="rounded-lg px-1.5 py-0.5 text-[17px] font-semibold text-[#20120C] transition-colors hover:bg-black/5"
            >
              {currentMonth}
            </button>

            {showMonthPicker && (
              <div
                className="absolute left-1/2 top-full z-10 mt-1 max-h-64 w-36 -translate-x-1/2 overflow-y-auto rounded-xl bg-white p-1.5 shadow-[0_8px_25px_rgba(0,0,0,0.12)] border border-[#E6DDD4]"
                onClick={(e) => e.stopPropagation()}
              >
                {months.map((month, index) => (
                  <button
                    key={month}
                    onClick={() => handleMonthSelect(index)}
                    className={cn(
                      "w-full rounded-lg px-3 py-2 text-left text-[14px] text-[#20120C] transition-colors hover:bg-black/5",
                      currentDate.getMonth() === index && "bg-[#2C140C] text-white"
                    )}
                  >
                    {month}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowYearPicker(!showYearPicker)
                setShowMonthPicker(false)
              }}
              className="rounded-lg px-1.5 py-0.5 text-[17px] font-semibold text-[#20120C] transition-colors hover:bg-black/5"
            >
              {currentYear}
            </button>

            {showYearPicker && (
              <div
                className="absolute left-1/2 top-full z-10 mt-1 max-h-64 w-24 -translate-x-1/2 overflow-y-auto rounded-xl bg-white p-1.5 shadow-[0_8px_25px_rgba(0,0,0,0.12)] border border-[#E6DDD4]"
                onClick={(e) => e.stopPropagation()}
              >
                {yearRange.map((year) => (
                  <button
                    key={year}
                    onClick={() => handleYearSelect(year)}
                    className={cn(
                      "w-full rounded-lg px-3 py-2 text-left text-[14px] text-[#20120C] transition-colors hover:bg-black/5",
                      currentYear === year && "bg-[#2C140C] text-white"
                    )}
                  >
                    {year}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={goToNextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#A1A1A1] transition-colors hover:bg-black/5 hover:text-[#20120C]"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Week days */}
      <div className="mb-4 grid grid-cols-7 gap-1">
        {weekDays.map((day) => (
          <div
            key={day}
            className="flex h-8 items-center justify-center text-[14px] font-medium text-[#8E8E93]"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const selected = isSelected(day.date)
          return (
            <button
              key={index}
              onClick={() => handleDateClick(day.date)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl text-[15px] transition-all duration-200",
                day.isCurrentMonth
                  ? "text-[#20120C] hover:bg-black/5 font-medium"
                  : "text-[#BDBDBD] hover:bg-black/5",
                selected && "bg-[#20120C] text-white hover:bg-[#20120C] shadow-md scale-105"
              )}
            >
              {day.date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { CustomCalendar as Calendar }

