import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

// These will be overridden by translations
const DEFAULT_MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

const DEFAULT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDaysInMonth(month: number, year: number) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number) {
    return new Date(year, month, 1).getDay();
}

interface CalendarGridProps {
    selectedDate: number;
    selectedMonth: number;
    selectedYear: number;
    onDateSelect: (day: number) => void;
    onMonthChange: (month: number) => void;
    onYearChange: (year: number) => void;
}

export default function CalendarGrid({
    selectedDate,
    selectedMonth,
    selectedYear,
    onDateSelect,
    onMonthChange,
    onYearChange,
}: CalendarGridProps) {
    const { t } = useTranslation();
    const MONTHS = t('calendar.grid.months', { returnObjects: true }) as string[] || DEFAULT_MONTHS;
    const MONTHS_SHORT = t('calendar.grid.monthsShort', { returnObjects: true }) as string[] || MONTHS.map(m => m.slice(0, 3));
    const DAYS = t('calendar.grid.days', { returnObjects: true }) as string[] || DEFAULT_DAYS;

    // viewMonth/viewYear control which month is displayed in the grid.
    // They are purely local — navigating months here does NOT trigger API calls.
    // The parent's selectedMonth/selectedYear only update when the user clicks a day.
    const [viewMonth, setViewMonth] = useState(selectedMonth);
    const [viewYear, setViewYear] = useState(selectedYear);
    const [showMonthPicker, setShowMonthPicker] = useState(false);
    const [showYearPicker, setShowYearPicker] = useState(false);

    const daysInMonth = getDaysInMonth(viewMonth, viewYear);
    const firstDay = getFirstDayOfMonth(viewMonth, viewYear);

    const blanks = Array.from({ length: firstDay }, (_, i) => i);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const today = new Date();
    const isCurrentMonth = today.getMonth() === viewMonth && today.getFullYear() === viewYear;
    const todayDate = today.getDate();

    function handleDayClick(day: number) {
        onDateSelect(day);
        onMonthChange(viewMonth);
        onYearChange(viewYear);
    }

    return (
        <div className="mx-4 bg-gradient-to-b -mt-2 from-[#D1A45C]/80 border border-white shadow-md shadow-black/30 overflow-x-hidden to-[#EBB863]/60 rounded-2xl p-4 ">
            {/* Month & Year Selectors */}
            <div className="flex items-center gap-4 mb-3">
                <div className="relative">
                    <Button
                        variant="ghost"
                        className="text-text-dark gap-1 px-2 h-8"
                        onClick={() => { setShowMonthPicker(!showMonthPicker); setShowYearPicker(false); }}
                    >
                        <h1 className='font-bold text-sm'>{MONTHS[viewMonth]}</h1>
                        <ChevronDown size={14} />
                    </Button>

                    {showMonthPicker && (
                        <div className="absolute top-9 left-0 z-20 bg-card-bg rounded-xl shadow-lg border border-border-light p-2 grid grid-cols-3 gap-1 w-56">
                            {MONTHS.map((m, i) => (
                                <button
                                    key={m}
                                    onClick={() => { setViewMonth(i); setShowMonthPicker(false); }}
                                    className={`text-xs py-2 px-1 rounded-lg transition-colors ${i === viewMonth ? 'bg-accent-primary text-white' : 'text-text-primary hover:bg-accent-gray'}`}
                                >
                                    {MONTHS_SHORT[i]}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="relative">
                    <Button
                        variant="ghost"
                        className="text-text-dark  gap-1 px-2 h-8"
                        onClick={() => { setShowYearPicker(!showYearPicker); setShowMonthPicker(false); }}
                    >
                        <h1 className='font-bold text-sm'>    {viewYear}</h1>

                        <ChevronDown size={14} />
                    </Button>

                    {showYearPicker && (
                        <div className="absolute top-9 left-0 z-20 bg-card-bg rounded-xl shadow-lg border border-border-light p-2 grid grid-cols-3 gap-1 w-40 max-h-48 overflow-y-auto">
                            {Array.from({ length: 11 }, (_, i) => viewYear - 5 + i).map((y) => (
                                <button
                                    key={y}
                                    onClick={() => { setViewYear(y); setShowYearPicker(false); }}
                                    className={`text-xs py-2 px-1 rounded-lg transition-colors ${y === viewYear ? 'bg-accent-primary text-white' : 'text-text-primary hover:bg-accent-gray'}`}
                                >
                                    {y}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 mb-1">
                {DAYS.map((day) => (
                    <div key={day} className="text-center text-xs font-medium text-text-secondary py-2">
                        {day}
                    </div>
                ))}
            </div>

            {/* Date Grid */}
            <div className="grid grid-cols-7 gap-y-1">
                {blanks.map((_, i) => (
                    <div key={`blank-${i}`} className="h-10" />
                ))}

                {days.map((day) => {
                    const isToday = isCurrentMonth && day === todayDate;
                    // A day is "selected" only when it matches the full date (day + month + year).
                    const isSelected =
                        day === selectedDate &&
                        viewMonth === selectedMonth &&
                        viewYear === selectedYear;
                    const isSaturday = (firstDay + day - 1) % 7 === 6;

                    return (
                        <button
                            key={day}
                            onClick={() => handleDayClick(day)}
                            className={`
                                h-10 w-10 flex items-center justify-center rounded-full text-sm transition-all duration-200
                                ${isSelected
                                    ? 'bg-accent-primary text-white font-semibold'
                                    : isToday
                                        ? 'bg-accent-primary/10 text-accent-primary font-semibold'
                                        : isSaturday
                                            ? 'text-red-400'
                                            : 'text-text-primary hover:bg-accent-gray/50'
                                }
                            `}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
