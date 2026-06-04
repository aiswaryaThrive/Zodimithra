import React, { useState, useRef } from 'react';
import { X, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import TimeInputField from '@/components/common/TimeInputField';
import { toast } from 'react-toastify';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CustomCalendar } from "@/components/ui/calendar";

import { useAddFamilyMemberMutation } from '@/store/family/api/family-api';

const getZodiacSign = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';
    return '';
};

interface AddFamilyMemberModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface FamilyMemberData {
    name: string;
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
}

export default function AddFamilyMemberModal({ isOpen, onClose }: AddFamilyMemberModalProps) {
    const [addFamilyMember, { isLoading }] = useAddFamilyMemberMutation();
    const [data, setData] = useState<FamilyMemberData>({
        name: '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
    });

    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [activeSearchField, setActiveSearchField] = useState<'birth' | null>(null);
    const debounceRef = useRef<any>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const to24Hour = (time: string): string => {
        if (!time) return '';
        const [hm, period] = time.split(' ');
        if (!period) return time;
        const [h, m] = hm.split(':').map(Number);
        const hour = period.toUpperCase() === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
        return `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    };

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
                toast.error('Your birth place is incorrect. Please update birth place in profile', { toastId: 'location-not-found' });
            }
            setSuggestions(results);
        } catch (e) {
            console.error("Failed to fetch location suggestions", e);
        }
    };

    const handleLocationChange = (val: string) => {
        setData({ ...data, locationDisplay: val, locationCoords: '' });
        setActiveSearchField('birth');
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!data.name.trim()) newErrors.name = 'Full name is required.';
        if (!data.date) newErrors.date = 'Date of birth is required.';
        if (!data.time) newErrors.time = 'Time of birth is required.';
        if (!data.locationDisplay.trim()) {
            newErrors.locationDisplay = 'Place of birth is required.';
        } else if (!data.locationCoords) {
            newErrors.locationDisplay = 'Please select a location from the suggestions.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const clearError = (field: string) => {
        if (errors[field]) setErrors((prev) => { const e = { ...prev }; delete e[field]; return e; });
    };

    const handleSave = async () => {
        if (!validate()) return;

        const zodiac = getZodiacSign(data.date);
        const [lat, lon] = data.locationCoords ? data.locationCoords.split(',') : ['', ''];

        try {
            await addFamilyMember({
                name: data.name,
                date_of_birth: data.date,
                birth_time: data.time ? to24Hour(data.time) : null,
                birth_place: data.locationDisplay || null,
                latitude: lat || null,
                longitude: lon || null,
                zodiac_sign: zodiac,
            }).unwrap();
            toast.success('Family member added successfully!');
            setData({ name: '', date: '', time: '', locationDisplay: '', locationCoords: '' });
            setErrors({});
            setSuggestions([]);
            onClose();
        } catch (err) {
            console.error("Failed to add family member:", err);
            toast.error('Failed to add family member. Please try again.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-[2px] px-4 py-6">
            <div className="relative w-full max-w-[420px] overflow-visible rounded-[28px] border border-[#2C140C] bg-[#F7F3EF] shadow-[0_24px_80px_rgba(0,0,0,0.32)] animate-in fade-in zoom-in duration-200">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full p-1 text-[#5B4336] transition-colors hover:bg-black/5"
                >
                    <X size={20} />
                </button>

                <div className="px-6 pt-8 pb-6 sm:px-8">
                    <div className="text-center">
                        <h2 className="text-[24px] font-semibold tracking-tight text-[#20120C]">Add Family Member</h2>
                        <p className="mt-2 text-[14px] leading-6 text-[#7B6B62]">
                            Enter the birth details of your family member
                        </p>
                    </div>

                    <div className="mt-6 space-y-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] font-semibold text-[#23150E]">Full Name</label>
                            <input
                                style={{ textTransform: "capitalize" }}
                                type="text"
                                placeholder="Enter full name"
                                className={`w-full h-[52px] px-0 bg-transparent outline-none text-[16px] text-[#23150E] placeholder:text-[#9D9188] transition-colors ${errors.name ? 'border-red-400' : ''}`}
                                value={data.name}
                                onChange={(e) => { setData({ ...data, name: e.target.value }); clearError('name'); }}
                            />

                            {errors.name && <p className="text-red-500 text-[13px]">{errors.name}</p>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] font-semibold text-[#23150E]">Date of Birth</label>
                            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                <PopoverTrigger asChild>
                                    <button type="button" className="w-full text-left">
                                        <div className="flex items-center gap-3 py-2">
                                            <span className="text-[#4E2D22]">
                                                <CalendarIcon size={19} />
                                            </span>
                                            <span className={`text-[16px] ${data.date ? 'text-[#23150E]' : 'text-[#8D8178]'}`}>
                                                {data.date ? formatForUI(data.date) : 'Select date'}
                                            </span>
                                        </div>

                                    </button>
                                </PopoverTrigger>
                                <PopoverContent
                                    className="z-[200] w-auto p-0 border-none bg-transparent shadow-none"
                                    align="start"
                                >
                                    <CustomCalendar
                                        selected={data.date ? new Date(data.date) : undefined}
                                        onSelect={(date) => {
                                            if (date) {
                                                const year = date.getFullYear();
                                                const month = String(date.getMonth() + 1).padStart(2, "0");
                                                const day = String(date.getDate()).padStart(2, "0");
                                                setData({ ...data, date: `${year}-${month}-${day}` });
                                                clearError('date');
                                                setCalendarOpen(false);
                                            }
                                        }}
                                    />
                                </PopoverContent>
                            </Popover>
                            {errors.date && <p className="text-red-500 text-[13px]">{errors.date}</p>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] font-semibold text-[#23150E]">Time of Birth</label>
                            <TimeInputField
                                value={data.time}
                                onChange={(val) => { setData({ ...data, time: val }); clearError('time'); }}
                                hasError={!!errors.time}
                                containerClassName="flex items-center gap-3 h-[52px] px-0 bg-transparent border-0 rounded-none focus-within:border-0"
                                iconClassName="text-[#4E2D22]"
                            />

                            {errors.time && <p className="text-red-500 text-[13px]">{errors.time}</p>}
                        </div>

                        <div className="flex flex-col gap-2 relative">
                            <label className="text-[16px] font-semibold text-[#23150E]">Place of Birth</label>
                            <div className="relative">
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#4E2D22]">
                                    <MapPin size={19} />
                                </span>
                                <input
                                    type="text"
                                    style={{ textTransform: "capitalize" }}
                                    placeholder="Search location..."
                                    className={`w-full h-[52px] pl-9 pr-0 bg-transparent outline-none text-[16px] text-[#23150E] placeholder:text-[#8D8178] transition-colors ${errors.locationDisplay ? 'border-red-400' : ''}`}
                                    value={data.locationDisplay}
                                    onChange={(e) => { handleLocationChange(e.target.value); clearError('locationDisplay'); }}
                                    onFocus={() => { setShowSuggestions(true); setActiveSearchField('birth'); }}
                                    autoComplete="off"
                                />
                            </div>

                            {errors.locationDisplay && <p className="text-red-500 text-[13px]">{errors.locationDisplay}</p>}
                            {showSuggestions && activeSearchField === 'birth' && suggestions.length > 0 && (
                                <div className="absolute left-0 top-[calc(100%-2px)] z-[120] mt-2 max-h-[180px] w-full overflow-y-auto rounded-[18px] border border-[#D9CDC1] bg-[#FFFDFC] shadow-[0_14px_35px_rgba(0,0,0,0.12)]">
                                    {suggestions.map((s, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className="block w-full border-b border-[#EEE4DA] px-4 py-3 text-left text-[14px] text-[#2B1B12] last:border-0 hover:bg-[#FBF6F1]"
                                            onClick={() => {
                                                setData({
                                                    ...data,
                                                    locationDisplay: s.display_name,
                                                    locationCoords: `${s.lat},${s.lon}`
                                                });
                                                clearError('locationDisplay');
                                                setShowSuggestions(false);
                                                setActiveSearchField(null);
                                            }}
                                        >
                                            {s.display_name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4">
                        <button
                            onClick={onClose}
                            disabled={isLoading}
                            className="h-[48px] rounded-full px-6 text-[16px] font-medium text-[#23150E] transition-colors hover:bg-black/5 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isLoading}
                            className="h-[48px] min-w-[170px] rounded-[12px] bg-[#34150F] px-6 text-[16px] font-medium text-white transition-all hover:bg-[#27100B] active:scale-[0.98] disabled:opacity-50"
                        >
                            {isLoading ? 'Adding...' : 'Add Member'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
