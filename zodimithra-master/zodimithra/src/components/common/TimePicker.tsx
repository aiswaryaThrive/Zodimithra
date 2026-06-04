import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface TimePickerProps {
    value: string; // "HH:mm" (24h)
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    iconClassName?: string;
    hasError?: boolean;
}

export default function TimePicker({
    value,
    onChange,
    placeholder = "--:--",
    className,
    iconClassName,
    hasError
}: TimePickerProps) {
    const [open, setOpen] = useState(false);

    // Parse 24h string to 12h components
    const parseTime = (timeStr: string) => {
        if (!timeStr) return { hour: "12", minute: "00", period: "AM" };
        const [hStr, mStr] = timeStr.split(':');
        const h = parseInt(hStr) || 0;
        const m = parseInt(mStr) || 0;
        const period = h >= 12 ? 'PM' : 'AM';
        const hour12 = h % 12 || 12;
        return {
            hour: String(hour12).padStart(2, '0'),
            minute: String(m).padStart(2, '0'),
            period
        };
    };

    const { hour, minute, period } = parseTime(value);

    const setTimeComponent = (type: 'hour' | 'minute' | 'period', val: string) => {
        let h = parseInt(hour);
        let m = parseInt(minute);
        let p = period;

        if (type === 'hour') h = parseInt(val);
        if (type === 'minute') m = parseInt(val);
        if (type === 'period') p = val;

        const h24 = p === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
        onChange(`${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    };

    const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
    const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
    const periods = ['AM', 'PM'];

    const displayTime = value ? (() => {
        const { hour, minute, period } = parseTime(value);
        return `${hour}:${minute} ${period}`;
    })() : placeholder;

    const defaultClassName = `flex items-center gap-3 w-full h-[54px] px-5 rounded-[16px] border ${hasError ? 'border-red-400' : 'border-[#EBE0D5]'} bg-[#FDFBF5] text-[15px] text-[#2B1B12] transition-colors focus:outline-none focus:border-[#2A0B07] shadow-sm`;
    const defaultIconClassName = "text-[#B0A095] shrink-0";

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button className={className || defaultClassName}>
                    <Clock size={20} className={iconClassName || defaultIconClassName} />
                    <span className={!value ? "text-[#B0A095]" : "font-medium"}>{displayTime}</span>
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-[260px] p-0 bg-white border border-[#EBE0D5] rounded-2xl shadow-xl overflow-hidden" align="start">
                <div className="flex h-[220px]">
                    {/* Hours */}
                    <div className="flex-1 overflow-y-auto py-2 border-r border-[#F0E6DD]">
                        <div className="text-[9px] text-center font-bold text-[#A49A96] mb-1 uppercase tracking-widest">Hours</div>
                        {hours.map(h => (
                            <button
                                key={h}
                                onClick={() => setTimeComponent('hour', h)}
                                className={`w-full py-2 text-[14px] font-semibold transition-colors ${hour === h ? 'bg-[#2A0B07] text-white' : 'text-[#4B342A] hover:bg-[#FDFBF5]'}`}
                            >
                                {h}
                            </button>
                        ))}
                    </div>
                    {/* Minutes */}
                    <div className="flex-1 overflow-y-auto py-2 border-r border-[#F0E6DD]">
                        <div className="text-[9px] text-center font-bold text-[#A49A96] mb-1 uppercase tracking-widest">Mins</div>
                        {minutes.map(m => (
                            <button
                                key={m}
                                onClick={() => setTimeComponent('minute', m)}
                                className={`w-full py-2 text-[14px] font-semibold transition-colors ${minute === m ? 'bg-[#2A0B07] text-white' : 'text-[#4B342A] hover:bg-[#FDFBF5]'}`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                    {/* Period */}
                    <div className="flex-1 py-2">
                        <div className="text-[9px] text-center font-bold text-[#A49A96] mb-1 uppercase tracking-widest">AM/PM</div>
                        {periods.map(p => (
                            <button
                                key={p}
                                onClick={() => setTimeComponent('period', p)}
                                className={`w-full py-2 text-[14px] font-semibold transition-colors ${period === p ? 'bg-[#2A0B07] text-white' : 'text-[#4B342A] hover:bg-[#FDFBF5]'}`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="p-2 border-t border-[#F0E6DD] bg-[#FDFBF5] flex justify-center">
                    <button
                        onClick={() => setOpen(false)}
                        className="w-full py-2 bg-[#2A0B07] text-white text-xs font-bold rounded-xl shadow-md active:scale-95 transition-all"
                    >
                        Confirm Time
                    </button>
                </div>
            </PopoverContent>
        </Popover>
    );
}
