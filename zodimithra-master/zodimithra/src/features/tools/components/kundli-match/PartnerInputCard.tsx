import React, { useState, useRef } from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import TimeInputField from '@/components/common/TimeInputField';
import { useTranslation } from 'react-i18next';

interface PartnerData {
    name: string;
    gender: 'male' | 'female' | '';
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
}

interface PartnerErrors {
    name?: string;
    gender?: string;
    date?: string;
    time?: string;
    location?: string;
}

interface PartnerInputCardProps {
    title: string;
    data: PartnerData;
    onChange: (data: PartnerData) => void;
    errors?: PartnerErrors;
}

export default function PartnerInputCard({ title, data, onChange, errors = {} }: PartnerInputCardProps) {
    const { t } = useTranslation();
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const debounceRef = useRef<any>(null);

    const formatForUI = (dateString: string) => {
        if (!dateString) return "";
        const [year, month, day] = dateString.split("-");
        return `${day}/${month}/${year}`;
    };

    const fetchSuggestions = async (query: string) => {
        if (!query || query.length < 3) {
            setSuggestions([]);
            return;
        }
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`);
            const results = await res.json();
            if (results.length === 0) {
                toast.error(t('tools.kundliMatch.locationError'), { toastId: 'location-not-found' });
            }
            setSuggestions(results);
        } catch (e) {
            console.error("Failed to fetch location suggestions", e);
        }
    };

    const handleLocationChange = (val: string) => {
        onChange({ ...data, locationDisplay: val, locationCoords: '' });
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    return (
        <div className="bg-white rounded-[20px] p-5 z-10 relative">
            <h2 className="text-[15px] font-serif text-text-primary mb-4">{title}</h2>

            <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] text-text-secondary font-medium">{t('tools.kundliMatch.fullName')} <span className="text-red-400">*</span></label>
                    <input
                        type="text"
                        style={{ textTransform: "capitalize" }}
                        placeholder={t('tools.kundliMatch.namePlaceholder')}
                        className={`w-full h-[48px] px-4 rounded-xl border bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37] ${errors.name ? 'border-red-400' : 'border-[#efe5d5]'}`}
                        value={data.name}
                        onChange={(e) => onChange({ ...data, name: e.target.value })}
                    />
                    {errors.name && <p className="text-[12px] text-red-500 mt-0.5">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] text-text-secondary font-medium">{t('tools.kundliMatch.gender')} <span className="text-red-400">*</span></label>
                    <div className={`flex gap-3 rounded-xl ${errors.gender ? 'ring-1 ring-red-400' : ''}`}>
                        <div
                            onClick={() => onChange({ ...data, gender: 'male' })}
                            className={`flex-1 h-[48px] flex items-center justify-center rounded-xl text-[14px] font-medium transition-all cursor-pointer ${data.gender === 'male' ? 'bg-[#2A0B07] text-white shadow-sm' : 'bg-[#F5F2F0]/50 border border-[#E7E0DA] text-[#757575]'}`}
                        >{t('tools.kundliMatch.male')}</div>
                        <div
                            onClick={() => onChange({ ...data, gender: 'female' })}
                            className={`flex-1 h-[48px] flex items-center justify-center rounded-xl text-[14px] font-medium transition-all cursor-pointer ${data.gender === 'female' ? 'bg-[#2A0B07] text-white shadow-sm' : 'bg-[#F5F2F0]/50 border border-[#E7E0DA] text-[#757575]'}`}
                        >{t('tools.kundliMatch.female')}</div>
                    </div>
                    {errors.gender && <p className="text-[12px] text-red-500 mt-0.5">{errors.gender}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] text-text-secondary font-medium">{t('tools.kundliMatch.dateOfBirth')} <span className="text-red-400">*</span></label>
                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                        <PopoverTrigger asChild>
                            <div className="relative cursor-pointer">
                                <span className="absolute left-4 top-[32%] -transform-y-1/2 text-[#D4AF37]">
                                    <CalendarIcon size={18} />
                                </span>
                                <input
                                    type="text"
                                    placeholder={t('tools.kundliMatch.selectDate')}
                                    value={data.date ? formatForUI(data.date) : ""}
                                    readOnly
                                    className={`w-full h-[48px] pl-11 pr-4 rounded-xl border bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37] cursor-pointer ${errors.date ? 'border-red-400' : 'border-[#efe5d5]'}`}
                                    onClick={() => setCalendarOpen(true)}
                                />
                            </div>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                            <Calendar
                                mode="single"
                                selected={data.date ? new Date(data.date) : undefined}
                                onSelect={(date) => {
                                    if (date) {
                                        const d = new Date(date);
                                        const year = d.getFullYear();
                                        const month = String(d.getMonth() + 1).padStart(2, "0");
                                        const day = String(d.getDate()).padStart(2, "0");
                                        onChange({ ...data, date: `${year}-${month}-${day}` });
                                        setCalendarOpen(false);
                                    }
                                }}
                                className="rounded-md border shadow-sm bg-white"
                                captionLayout="dropdown"
                            />
                        </PopoverContent>
                    </Popover>
                    {errors.date && <p className="text-[12px] text-red-500 mt-0.5">{errors.date}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] text-text-secondary font-medium">{t('tools.kundliMatch.timeOfBirth')} <span className="text-red-400">*</span></label>
                    <TimeInputField
                        value={data.time ? (() => {
                            const [h, m] = data.time.split(':');
                            const hour = parseInt(h);
                            const period = hour >= 12 ? 'PM' : 'AM';
                            const h12 = ((hour % 12) || 12).toString().padStart(2, '0');
                            return `${h12}:${m} ${period}`;
                        })() : ''}
                        onChange={(val) => {
                            if (!val) { onChange({ ...data, time: '' }); return; }
                            const [hm, period] = val.split(' ');
                            const [h, m] = hm.split(':').map(Number);
                            const hour = period.toUpperCase() === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
                            onChange({ ...data, time: `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')}` });
                        }}
                        hasError={!!errors.time}
                    />
                    {errors.time && <p className="text-[12px] text-red-500 mt-0.5">{errors.time}</p>}
                </div>

                <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[13px] text-text-secondary font-medium">{t('tools.kundliMatch.placeOfBirth')} <span className="text-red-400">*</span></label>
                    <div className="relative">
                        <span className="absolute left-4 top-[32%] -transform-y-1/2 text-[#D4AF37]">
                            <MapPin size={18} />
                        </span>
                        <input
                            type="text"
                            style={{ textTransform: "capitalize" }}
                            placeholder={t('tools.kundliMatch.searchLocation')}
                            className={`w-full h-[48px] pl-11 pr-4 rounded-xl border bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37] ${errors.location ? 'border-red-400' : 'border-[#efe5d5]'}`}
                            value={data.locationDisplay}
                            onChange={(e) => handleLocationChange(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            autoComplete="off"
                        />
                    </div>
                    {errors.location && <p className="text-[12px] text-red-500 mt-0.5">{errors.location}</p>}

                    {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute top-[75px] left-0 w-full bg-white border border-[#EFE5D5] rounded-xl shadow-lg z-50 overflow-hidden max-h-[200px] overflow-y-auto">
                            {suggestions.map((s, i) => (
                                <div
                                    key={i}
                                    className="px-4 py-3 hover:bg-[#FDFBF7] cursor-pointer text-[14px] text-text-primary border-b border-[#EFE5D5] last:border-0"
                                    onClick={() => {
                                        onChange({
                                            ...data,
                                            locationDisplay: s.display_name,
                                            locationCoords: `${s.lat},${s.lon}`
                                        });
                                        setShowSuggestions(false);
                                    }}
                                >
                                    {s.display_name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
