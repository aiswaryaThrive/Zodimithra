import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Calendar as CalendarIcon, Bell } from 'lucide-react';
import TimeInputField from '@/components/common/TimeInputField';
import { toast } from 'react-toastify';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useCreateEventMutation } from '@/store/events/api/events-api';

interface AddEventModalProps {
    formattedDate: string;       // e.g. "12 March 2026" — display only (initial value)
    selectedDateStr: string;     // e.g. "2026-03-12" — initial date
    onClose: () => void;
}

const formatForDisplay = (dateStr: string, t: any) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-').map(Number);
    const months = t('calendar.grid.months', { returnObjects: true }) as string[];
    return `${day} ${months[month - 1]} ${year}`;
};

export default function AddEventModal({ selectedDateStr, onClose }: AddEventModalProps) {
    const { t } = useTranslation();
    const [eventTitle, setEventTitle] = useState('');
    const [eventDate, setEventDate] = useState(selectedDateStr);
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [eventTime, setEventTime] = useState('');
    const [reminder, setReminder] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [createEvent, { isLoading: isCreating }] = useCreateEventMutation();

    const to24Hour = (time: string): string => {
        if (!time) return '';
        const [hm, period] = time.split(' ');
        if (!period) return time;
        const [h, m] = hm.split(':').map(Number);
        const hour = period.toUpperCase() === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
        return `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    };

    const clearError = (field: string) => {
        if (errors[field]) setErrors((prev) => { const e = { ...prev }; delete e[field]; return e; });
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!eventTitle.trim()) newErrors.title = t('calendar.modal.errors.nameRequired');
        if (!eventDate) newErrors.date = t('calendar.modal.errors.dateRequired');
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;
        try {
            await createEvent({
                title: eventTitle.trim(),
                date: eventDate,
                time: to24Hour(eventTime),
                reminder: reminder
            }).unwrap();
            toast.success(t('calendar.modal.messages.success'));
            onClose();
        } catch (e) {
            console.error('Failed to create event', e);
            toast.error(t('calendar.modal.messages.failed'));
        }
    };

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />

            <div className="relative w-full max-w-[400px] bg-[#ECECEC] rounded-[16px] z-10 shadow-[0px_4px_20px_-4px_rgba(54,47,43,0.08)] overflow-hidden flex flex-col">
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-1 text-[#8A8A8A] hover:text-[#1A1A1A] transition-colors z-20"
                >
                    <X size={20} strokeWidth={1.5} />
                </button>

                <div className="p-8 pb-8 flex-1 overflow-y-auto">
                    <div className="flex flex-col items-center gap-[6px] mb-8">
                        <h3 className="font-sofia font-semibold text-[19.7px] leading-[28px] tracking-[-0.5px] text-[#1A1A1A] text-center">
                            {t('calendar.modal.addTitle')}
                        </h3>
                        <p className="font-poppins font-normal text-[14px] leading-[20px] text-[#757575] text-center">
                            {t('calendar.modal.addSubtitle')}
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {/* Event Name */}
                        <div className="flex flex-col gap-[9.5px]">
                            <label className="text-[14px] font-medium text-[#1A1A1A] block">
                                {t('calendar.modal.eventName')}
                            </label>
                            <input
                                type="text"
                                value={eventTitle}
                                onChange={(e) => { setEventTitle(e.target.value); clearError('title'); }}
                                placeholder={t('calendar.modal.enterEventName')}
                                className={`w-full px-4 h-[40px] rounded-[12px] bg-[#ECECEC]/50 border border-[#ECECEC] text-[#1A1A1A] placeholder:text-[#757575] text-[16px] focus:outline-none focus:ring-1 focus:ring-[#31150E] transition-colors ${errors.title ? 'ring-1 ring-red-400 border-transparent' : ''}`}
                                autoFocus
                            />
                            {errors.title && <p className="text-red-500 text-[13px] pl-1">{errors.title}</p>}
                        </div>

                        {/* Event Date — editable calendar picker */}
                        <div className="flex flex-col gap-[9.5px]">
                            <label className="text-[14px] font-medium text-[#1A1A1A] block">
                                {t('calendar.modal.eventDate')}
                            </label>
                            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                <PopoverTrigger asChild>
                                    <div className={`w-full px-4 h-[40px] rounded-[12px] bg-[#ECECEC]/50 border border-[#ECECEC] flex items-center gap-[16px] cursor-pointer hover:bg-[#ECECEC]/80 transition-colors ${errors.date ? 'ring-1 ring-red-400 border-transparent' : ''}`}>
                                        <CalendarIcon size={16} className="text-[#2A0B07] shrink-0" strokeWidth={1.5} />
                                        <span className={`text-[16px] ${eventDate ? 'text-[#1A1A1A]' : 'text-[#757575]'}`}>
                                            {eventDate ? formatForDisplay(eventDate, t) : t('calendar.modal.selectDate')}
                                        </span>
                                    </div>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0 bg-white z-[1100] rounded-[16px] shadow-lg border-none" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={eventDate ? new Date(eventDate) : undefined}
                                        onSelect={(date) => {
                                            if (date) {
                                                const year = date.getFullYear();
                                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                                const day = String(date.getDate()).padStart(2, '0');
                                                setEventDate(`${year}-${month}-${day}`);
                                                clearError('date');
                                                setCalendarOpen(false);
                                            }
                                        }}
                                        className="rounded-[16px] border shadow-sm bg-white"
                                        captionLayout="dropdown"
                                    />
                                </PopoverContent>
                            </Popover>
                            {errors.date && <p className="text-red-500 text-[13px] pl-1">{errors.date}</p>}
                        </div>

                        {/* Time of Event */}
                        <div className="flex flex-col gap-[9.5px]">
                            <label className="text-[14px] font-medium text-[#1A1A1A] block">
                                {t('calendar.modal.timeOfEvent')}
                            </label>
                            <TimeInputField
                                value={eventTime}
                                onChange={setEventTime}
                                containerClassName="flex items-center gap-[16px] h-[40px] px-4 rounded-[12px] border border-[#ECECEC] bg-[#ECECEC]/50 focus-within:ring-1 focus-within:ring-[#31150E] transition-colors"
                                iconClassName="text-[#2A0B07] w-4 h-4"
                            />
                        </div>

                        {/* Reminder */}
                        <div className="flex flex-col gap-[9.5px]">
                            <label className="text-[14px] font-medium text-[#1A1A1A] block">
                                {t('calendar.modal.reminder')}
                            </label>
                            <div className="relative">
                                <Bell size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2A0B07]" strokeWidth={1.5} />
                                <input
                                    type="text"
                                    value={reminder}
                                    onChange={(e) => setReminder(e.target.value)}
                                    placeholder={t('calendar.modal.setReminder')}
                                    className="w-full pl-[44px] pr-4 h-[40px] rounded-[12px] bg-[#ECECEC]/50 border border-[#ECECEC] text-[#1A1A1A] placeholder:text-[#757575] text-[16px] focus:outline-none focus:ring-1 focus:ring-[#31150E] transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-8">
                        <button
                            onClick={onClose}
                            disabled={isCreating}
                            className="flex-1 h-[48px] text-[#1A1A1A] text-[15px] font-semibold hover:bg-black/[0.05] rounded-[16px] transition-colors"
                        >
                            {t('calendar.modal.cancel')}
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isCreating}
                            className="flex-1 h-[48px] rounded-[16px] bg-[#31150E] text-white text-[15px] font-semibold transition-all shadow-[0px_4px_20px_-4px_rgba(54,47,43,0.08)] active:scale-95 hover:bg-[#25100B] disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isCreating ? (
                                <>
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                                    </svg>
                                    {t('calendar.modal.saving')}
                                </>
                            ) : t('calendar.modal.saveEvent')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
