import { useState } from 'react';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';

interface FormState {
    name: string;
    dob: string;
    time: string;
}

interface NumerologyInputFormProps {
    onCalculate: (form: FormState) => void;
    isLoading: boolean;
}

function formatDateDisplay(dateStr: string, locale: string): string {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

function formatTimeDisplay(timeStr: string, locale: string): string {
    if (!timeStr) return '';
    const [h, min] = timeStr.split(':').map(Number);
    const date = new Date();
    date.setHours(h, min, 0, 0);
    return new Intl.DateTimeFormat(locale, {
        hour: 'numeric',
        minute: '2-digit',
    }).format(date);
}

const inputClass =
    'w-full h-[52px] rounded-[14px] bg-white border border-[#EDE3D8] outline-none text-[15px] text-[#2E241E] px-4 focus:border-[#D49E6A] transition-colors';

export default function NumerologyInputForm({ onCalculate, isLoading }: NumerologyInputFormProps) {
    const { t, i18n } = useTranslation();
    const [form, setForm] = useState<FormState>({ name: '', dob: '', time: '' });
    const [calendarOpen, setCalendarOpen] = useState(false);
    const locale = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];

    const isReady = !!(form.name.trim() && form.dob && form.time);

    return (
        <div className="px-5 flex flex-col gap-3">
            {/* Name */}
            <input
                type="text"
                style={{ textTransform: "capitalize" }}
                placeholder={t('numerology.inputs.namePlaceholder')}
                className={inputClass}
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />

            {/* Date of Birth */}
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                    <div className="relative cursor-pointer">
                        <input
                            type="text"
                            placeholder={t('numerology.inputs.dateOfBirth')}
                            value={formatDateDisplay(form.dob, locale)}
                            readOnly
                            className={`${inputClass} pr-11 cursor-pointer`}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <CalendarIcon size={19} color="#D49E6A" />
                        </span>
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                    <Calendar
                        mode="single"
                        selected={form.dob ? new Date(form.dob) : undefined}
                        onSelect={date => {
                            if (date) {
                                const y = date.getFullYear();
                                const m = String(date.getMonth() + 1).padStart(2, '0');
                                const d = String(date.getDate()).padStart(2, '0');
                                setForm(f => ({ ...f, dob: `${y}-${m}-${d}` }));
                                setCalendarOpen(false);
                            }
                        }}
                        className="rounded-md border shadow-sm bg-white"
                        captionLayout="dropdown"
                    />
                </PopoverContent>
            </Popover>

            {/* Time — hidden native picker over a styled display div */}
            <div className="relative h-[52px]">
                {/* Invisible native input covers the whole area to capture clicks/picker */}
                <input
                    type="time"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    value={form.time}
                    onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                    onClick={e => {
                        try {
                            if ('showPicker' in HTMLInputElement.prototype) {
                                (e.target as HTMLInputElement).showPicker();
                            }
                        } catch { /* ignore */ }
                    }}
                />
                {/* Visible styled display */}
                <div className="w-full h-full rounded-[14px] bg-white border border-[#EDE3D8] flex items-center px-4 pr-11 pointer-events-none">
                    <span className={`text-[15px] ${form.time ? 'text-[#2E241E]' : 'text-[#A89080]'}`}>
                        {form.time ? formatTimeDisplay(form.time, locale) : t('numerology.inputs.timeOfBirth')}
                    </span>
                </div>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-20">
                    <Clock size={19} color="#D49E6A" />
                </span>
            </div>

            {/* Calculate Button */}
            <button
                disabled={!isReady || isLoading}
                onClick={() => onCalculate(form)}
                className="mt-1 w-full h-[52px] rounded-[20px] bg-[#2A0B07] text-white  font-medium text-[12px] tracking-widest shadow-md flex items-center justify-center transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
            >
                {isLoading ? (
                    <GlobalLoader fullScreen={false} size={28} />
                ) : (
                    t('numerology.inputs.calculate')
                )}
            </button>
        </div>
    );
}
