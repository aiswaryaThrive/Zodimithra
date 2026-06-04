import React, { useState, useRef } from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useTranslation } from 'react-i18next';
import TimeInputField from '@/components/common/TimeInputField';

interface PartnerData {
    name: string;
    gender: 'male' | 'female' | '';
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
}

interface PartnerInputCardProps {
    title: string;
    data: PartnerData;
    onChange: (data: PartnerData) => void;
}

export default function PartnerInputCard({ title, data, onChange }: PartnerInputCardProps) {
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
                toast.error(t('muhurth.errors.incorrectBirthPlace'), { toastId: 'location-not-found' });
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
        <div className="bg-white rounded-[16px] p-5 z-10 relative">
            <h2 className="text-[16px] font-[600] text-text-primary mb-4">{title}</h2>

            <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-text-secondary font-medium">{t('muhurth.labels.fullName')}</label>
                    <input
                        type="text"
                        style={{ textTransform: "capitalize" }}
                        placeholder={t('muhurth.placeholders.enterName')}
                        className="w-full h-[48px] px-4 rounded-xl border border-[#ECECEC] bg-[#f5f5f5] outline-none text-[16px] placeholder:text-[#989898]"
                        value={data.name}
                        onChange={(e) => onChange({ ...data, name: e.target.value })}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-[#757575] font-medium">{t('muhurth.labels.gender')}</label>
                    <div className="flex gap-3">
                        <div
                            onClick={() => onChange({ ...data, gender: 'male' })}
                            className={`px-8 py-2 flex items-center justify-center rounded-[12px] text-[14px] font-medium transition-all cursor-pointer ${data.gender === 'male' ? 'bg-[#2a0c06] text-[#ECECEC] shadow-sm' : 'bg-[#f5f5f5] border border-[#ECECEC] text-[#757575]'}`}
                        >{t('muhurth.labels.male')}</div>
                        <div
                            onClick={() => onChange({ ...data, gender: 'female' })}
                            className={`px-6 py-2  flex items-center justify-center rounded-[12px] text-[14px] font-medium transition-all cursor-pointer ${data.gender === 'female' ? 'bg-[#2a0c06] text-[#ECECEC] shadow-sm' : 'bg-[#f5f5f5] border border-[#ECECEC] text-[#757575]'}`}
                        >{t('muhurth.labels.female')}</div>
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-[#757575] font-medium">{t('muhurth.labels.dob')}</label>
                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                        <PopoverTrigger asChild>
                            <div className="relative cursor-pointer">
                                <span className="absolute left-4 top-[32%] -transform-y-1/2 text-[#D4AF37]">
                                    <CalendarIcon size={18} className='text-[#33181c]' />
                                </span>
                                <input
                                    type="text"
                                    placeholder={t('muhurth.placeholders.selectDate')}
                                    value={data.date ? formatForUI(data.date) : ""}
                                    readOnly
                                    className="w-full h-[48px] pl-11 pr-4 rounded-xl border border-[#ECECEC] bg-[#f5f5f5] outline-none text-[16px]  cursor-pointer"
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
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-[#757575] font-medium">{t('muhurth.labels.tob')}</label>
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
                    />
                </div>

                <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[12px] text-[#757575] font-medium">{t('muhurth.labels.pob')}</label>
                    <div className="relative">
                        <span className="absolute left-4 top-[32%] -transform-y-1/2 text-[#D4AF37]">
                            <MapPin size={18}  className='text-[#2A0B07]'/>
                        </span>
                        <input
                            type="text"
                            style={{ textTransform: "capitalize" }}
                            placeholder={t('muhurth.placeholders.searchLocation')}
                            className="w-full h-[48px] pl-11 pr-4 rounded-xl border border-[#ECECEC] bg-[#f5f5f5] outline-none text-[16px] focus:border-[#D4AF37]"
                            value={data.locationDisplay}
                            onChange={(e) => handleLocationChange(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            autoComplete="off"
                        />
                    </div>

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
