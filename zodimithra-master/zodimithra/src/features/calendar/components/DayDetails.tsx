import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Moon, PartyPopper, Plus, SquareMenu, X } from 'lucide-react';
import type { PanchangData, InauspiciousData, AuspiciousData } from '@/types/calendar/calendar-types';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import AddEventModal from './AddEventModal';
import {
    useGetEventsQuery,
    useDeleteEventMutation,
} from '@/store/events/api/events-api';

const DEFAULT_MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

interface DayDetailsProps {
    selectedDate: number;
    selectedMonth: number;
    selectedYear: number;
    panchangData?: PanchangData;
    inauspiciousData?: InauspiciousData;
    auspiciousData?: AuspiciousData;
    holidays?: any[];
    isLoading?: boolean;
}

export default function DayDetails({ selectedDate, selectedMonth, selectedYear, panchangData, inauspiciousData, auspiciousData, holidays, isLoading }: DayDetailsProps) {
    const { t } = useTranslation();
    const MONTHS = t('calendar.grid.months', { returnObjects: true }) as string[] || DEFAULT_MONTHS;
    const formattedDate = `${selectedDate} ${MONTHS[selectedMonth]} ${selectedYear}`;

    // Format selected date as YYYY-MM-DD for the backend
    const selectedDateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;

    // Modal state
    const [showModal, setShowModal] = useState(false);

    // Events API
    const { data: userEvents = [] } = useGetEventsQuery();
    const [deleteEvent] = useDeleteEventMutation();

    // Filter events for the selected date
    const eventsForDay = userEvents.filter((e) => e.date === selectedDateStr);

    const getActiveItem = (items?: any[]) => {
        if (!items || items.length === 0) return null;

        const now = new Date();
        const isToday = selectedDate === now.getDate() && selectedMonth === now.getMonth() && selectedYear === now.getFullYear();

        const targetTime = isToday
            ? now.getTime()
            : new Date(selectedYear, selectedMonth, selectedDate, 12, 0, 0).getTime();

        const active = items.find((item: any) => {
            const start = new Date(item.start).getTime();
            const end = new Date(item.end).getTime();
            return start <= targetTime && targetTime <= end;
        });

        return active || items[0];
    };

    const activeNakshatra = getActiveItem(panchangData?.nakshatra);
    const activeTithi = getActiveItem(panchangData?.tithi);

    const rahuKaalRaw = inauspiciousData?.muhurat?.find((m) => m.name === 'Rahu');
    const rahuKaal = rahuKaalRaw?.period?.[0];
    const rahuStart = rahuKaal?.start ? new Date(rahuKaal.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : null;
    const rahuEnd = rahuKaal?.end ? new Date(rahuKaal.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : null;

    const abhijitRaw = auspiciousData?.muhurat?.find((m) => m.name === 'Abhijit Muhurat' || m.name === 'Amrit Kaal');
    const abhijitMuhurat = abhijitRaw?.period?.[0];
    const shubhStart = abhijitMuhurat?.start ? new Date(abhijitMuhurat.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : null;
    const shubhEnd = abhijitMuhurat?.end ? new Date(abhijitMuhurat.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : null;

    if (isLoading) {
        return (
            <div className="py-20">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    return (
        <>
            <div className="mx-4 mt-4 border border-border-white shadow-lg shadow-black/30 rounded-2xl p-4 bg-gradient-to-br from-bg-secondary to-bg-secondary/60">
                {/* Section Header */}
                <div className="flex justify-between items-center mb-2">
                    <h1 className="text-lg font-bold  text-text-primary">{t('calendar.details.title')}</h1>
                    <span className="text-sm text-text-primary font-medium">{formattedDate}</span>
                </div>

                {/* Nakshatra, Tithi & Festival — single card */}
                <div className="border border-[#DCC6A0]/60 bg-[#F0F0F0] rounded-2xl p-4 mb-4">
                    {/* Nakshatra & Tithi row */}
                    <div className="flex flex-col gap-4 ">
                        {/* Nakshatra */}
                        {activeNakshatra && (
                            <div className="flex items-center gap-3">
                                <Star size={24} className="text-[#6B1C10]" strokeWidth={1.5} />
                                <div>
                                    <p className="text-sm font-semibold text-text-background">{activeNakshatra.name}</p>
                                    <p className="text-xs text-text-primary">{t('calendar.details.rulingPlanet', { planet: activeNakshatra.lord?.vedic_name || activeNakshatra.lord?.name || 'Unknown' })}</p>
                                </div>
                            </div>
                        )}

                        {/* Tithi */}
                        {activeTithi && (
                            <div className="flex items-center gap-2">
                                <Moon size={22} className="text-[#6B1C10]" strokeWidth={1.5} />
                                <span className="text-xs font-semibold text-text-background">{activeTithi.name} ({activeTithi.paksha})</span>
                            </div>
                        )}
                    </div>

                    {/* Festival */}
                    {holidays && holidays.length > 0 ? (
                        holidays.map((holiday: any, idx: number) => (
                            <div key={idx} className="flex items-start gap-3 mt-4">
                                <PartyPopper size={24} className="text-[#6B1C10] shrink-0 mt-0.5" strokeWidth={1.5} />
                                <div>
                                    <p className="text-sm font-semibold text-text-background">{holiday.name}</p>
                                    <p className="text-xs text-text-primary mt-0.5">
                                        {holiday.description || t('calendar.details.enjoyDay')}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex items-start gap-3 mt-4">
                            <PartyPopper size={24} className="text-[#6B1C10] shrink-0 mt-0.5" strokeWidth={1.5} />
                            <div>
                                <p className="text-sm font-semibold text-text-background">{t('calendar.details.noHolidays')}</p>
                                <p className="text-xs text-text-primary mt-0.5">
                                    {t('calendar.details.noHolidaysDesc')}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Rahu Kaal & Shubh Muhurat */}
                <div className="flex gap-3 mb-4">
                    <div className="flex-1 border border-[#DCC6A0]/60 rounded-xl p-2 text-center">
                        <p className="text-xs font-medium text-red-500 mb-2">{t('calendar.details.rahuKaal')}</p>
                        {rahuStart && rahuEnd && (
                            <p className="text-sm font-semibold text-text-primary">{rahuStart} - {rahuEnd}</p>
                        )}
                    </div>
                    <div className="flex-1 border border-[#DCC6A0]/60 rounded-xl p-2 text-center">
                        <p className="text-xs font-medium text-green-600 mb-2">{t('calendar.details.shubhMuhurat')}</p>
                        {shubhStart && shubhEnd && (
                            <p className="text-sm font-semibold text-text-primary">{shubhStart} - {shubhEnd}</p>
                        )}
                    </div>
                </div>

                {/* Your Events */}
                <div className="border border-[#DCC6A0]/60 bg-[#F0F0F0] rounded-2xl p-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                        <SquareMenu size={18} className="text-text-primary" strokeWidth={1.5} />
                        <p className="text-xs font-semibold text-text-background">{t('calendar.details.yourEvents')}</p>
                    </div>

                    {eventsForDay.length > 0 ? (
                        <div className="flex flex-col gap-2">
                            {eventsForDay.map((event) => (
                                <div
                                    key={event.id}
                                    className="flex items-center justify-between   border border-[#DCC6A0]/40 rounded-xl px-3 py-2"
                                >
                                    <div>
                                        <p className="text-sm font-medium text-text-primary">{event.title}</p>
                                        {event.time && (
                                            <p className="text-[10px] text-text-primary mt-0.5">
                                                {(() => {
                                                    const [hours, minutes] = (event.time || '').split(':').map(Number);
                                                    if (isNaN(hours) || isNaN(minutes)) return event.time;
                                                    const ampm = hours >= 12 ? 'PM' : 'AM';
                                                    const h12 = hours % 12 || 12;
                                                    return `${h12}:${String(minutes).padStart(2, '0')} ${ampm}`;
                                                })()}
                                            </p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => deleteEvent(event.id)}
                                        className="ml-2 p-1 rounded-full hover:bg-red-100 transition-colors"
                                        aria-label="Delete event"
                                    >
                                        <X size={14} className="text-red-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-text-primary ">{t('calendar.details.noEvents')}</p>
                    )}
                </div>

                {/* Add Events Button */}
                <button
                    onClick={() => setShowModal(true)}
                    className="w-full border flex items-center justify-center border-[#D49E6A] bg-bg-dark hover:bg-bg-secondary/80 text-text-light rounded-xl h-12 font-bold text-sm transition-colors"
                >
                    <Plus size={20} strokeWidth={4} className="text-text-light mr-2 mb-0.5" /> {t('calendar.details.addEvent')}
                </button>
            </div>

            {/* Add Event Modal */}
            {showModal && (
                <AddEventModal
                    formattedDate={formattedDate}
                    selectedDateStr={selectedDateStr}
                    onClose={() => setShowModal(false)}
                />
            )}
        </>
    );
}
