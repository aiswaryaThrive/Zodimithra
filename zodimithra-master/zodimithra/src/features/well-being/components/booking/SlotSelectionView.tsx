import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';
import { useGetAvailableDatesQuery, useGetAvailableSlotsQuery } from '@/store/well-being/api/slots-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';

interface SlotSelectionViewProps {
    serviceType: 'pooja' | 'vastu' | 'healing' | 'numerology';
    serviceId?: number;
    creatorId?: number;
    onSelectSlot: (slot: any) => void;
    selectedSlotId?: number;
}

export default function SlotSelectionView({ serviceType, serviceId, creatorId, onSelectSlot, selectedSlotId }: SlotSelectionViewProps) {
    const isHealing = serviceType === 'healing';

    const { data: availableDates, isLoading: isLoadingDates } = useGetAvailableDatesQuery({
        service_type: serviceType,
        ...(isHealing ? {} : { service_id: serviceId }),
        creator_id: creatorId,
    });

    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Default to first available date
    useMemo(() => {
        if (availableDates && availableDates.length > 0 && !selectedDate) {
            setSelectedDate(availableDates[0]);
        }
    }, [availableDates, selectedDate]);

    const { data: slots, isLoading: isLoadingSlots } = useGetAvailableSlotsQuery(
        {
            service_type: serviceType,
            ...(isHealing ? {} : { service_id: serviceId }),
            date: selectedDate || '',
            creator_id: creatorId,
        },
        { skip: !selectedDate }
    );

    const formatTime = (time: string) => {
        return format(parseISO(`2000-01-01T${time}`), 'hh:mm a');
    };

    if (isLoadingDates) {
        return <GlobalLoader fullScreen={false} />;
    }

    if (!availableDates || availableDates.length === 0) {
        return (
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 text-center border border-[#683F27]/10">
                <Calendar className="w-12 h-12 text-[#683F27]/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-text-primary mb-2">No Slots Available</h3>
                <p className="text-text-tertiary text-sm leading-relaxed">
                    It looks like there are no upcoming slots for this service. Please check back later or contact support.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Date Selector */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-text-primary flex items-center gap-2">
                        <Calendar size={18} className="text-[#683F27]" />
                        Select Date
                    </p>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-1 px-1">
                    {availableDates.map((dateStr) => {
                        const date = parseISO(dateStr);
                        const isSelected = selectedDate === dateStr;
                        return (
                            <button
                                key={dateStr}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`flex flex-col items-center min-w-[76px] py-4 rounded-xl transition-all duration-300 ${isSelected
                                    ? 'bg-[#2A0B07] text-white'
                                    : 'bg-white shadow-sm text-text-primary'
                                    }`}
                            >
                                <span className={`text-[11px] font-medium mb-1 ${isSelected ? 'text-white/80' : 'text-[#A07C64]'}`}>
                                    {format(date, 'EEE')}
                                </span>
                                <span className="text-2xl font-bold font-serif mb-1">{format(date, 'dd')}</span>
                                <span className={`text-[12px] font-medium ${isSelected ? 'text-white/70' : 'text-[#A07C64]'}`}>
                                    {format(date, 'MMM')}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Time Selector */}
            <section className="relative">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-text-primary flex items-center gap-2">
                        <Clock size={18} className="text-[#683F27]" />
                        Select Time
                    </p>
                    {selectedDate && (
                        <span className="text-sm font-medium text-text-tertiary">
                            {format(parseISO(selectedDate), 'MMMM dd, yyyy')}
                        </span>
                    )}
                </div>

                {isLoadingSlots ? (
                    <GlobalLoader fullScreen={false} />
                ) : !slots || slots.length === 0 ? (
                    <div className="py-8 text-center text-text-tertiary bg-[#683F27]/5 rounded-2xl border border-dashed border-[#683F27]/20">
                        <p className="text-sm">No available slots for this date.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-3">
                        {slots.map((slot) => {
                            const isSelected = selectedSlotId === slot.id;
                            const isBooked = slot.is_booked;

                            let btnClasses = 'relative h-10 flex items-center justify-center rounded-lg font-semibold text-[13px] transition-all duration-200 ';

                            if (isBooked) {
                                btnClasses += 'bg-[#683F27]/20 text-[#A07C64] border border-[#EBE391] opacity-70 cursor-not-allowed';
                            } else if (isSelected) {
                                btnClasses += 'bg-[#2A0B07] text-white shadow-md shadow-[#2A0B07]/30 scale-105 z-10';
                            } else {
                                btnClasses += 'bg-white text-text-primary shadow-sm hover:border-[#683F27]/30';
                            }

                            return (
                                <button
                                    key={slot.id}
                                    onClick={() => !isBooked && onSelectSlot(slot)}
                                    disabled={isBooked}
                                    className={btnClasses}
                                >
                                    {formatTime(slot.start_time)}
                                </button>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Hint */}
            <div className="bg-amber-50 rounded-2xl p-4 flex gap-3 items-start border border-amber-100/50">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-700">
                    <Clock size={16} />
                </div>
                <div>
                    <h4 className="text-[13px] font-bold text-amber-900 mb-0.5">Note</h4>
                    <p className="text-xs text-amber-800/70 leading-relaxed font-medium">
                        Please be ready 5 minutes before your scheduled slot. The session will be conducted online.
                    </p>
                </div>
            </div>
        </div>
    );
}
