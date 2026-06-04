import { useRef, useState } from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import TimeInputField from '@/components/common/TimeInputField';
import { toast } from 'react-toastify';

const formatForDisplay = (dateStr: string, t: any) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-').map(Number);
    const months = t('calendar.grid.months', { returnObjects: true }) as string[];
    if (months && months.length === 12) {
        return `${day} ${months[month - 1]} ${year}`;
    }
    return `${day}/${month}/${year}`;
};

interface GemstoneFinderFormProps {
    dateOfBirth: string;
    setDateOfBirth: (val: string) => void;
    timeOfBirth: string;
    setTimeOfBirth: (val: string) => void;
    placeOfBirth: string;
    setPlaceOfBirth: (val: string) => void;
    locationCoords: string;
    setLocationCoords: (val: string) => void;
    gender: 'male' | 'female';
    setGender: (val: 'male' | 'female') => void;
}

export default function GemstoneFinderForm({
    dateOfBirth,
    setDateOfBirth,
    timeOfBirth,
    setTimeOfBirth,
    placeOfBirth,
    setPlaceOfBirth,
    locationCoords,
    setLocationCoords,
    gender,
    setGender
}: GemstoneFinderFormProps) {
    const { t } = useTranslation();
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const fetchSuggestions = async (query: string) => {
        if (!query || query.length < 3) { setSuggestions([]); return; }
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`);
            const results = await res.json();
            if (results.length === 0) {
                toast.error(t('tools.mangalDosh.locationError') || 'Location not found', { toastId: 'location-not-found' });
            }
            setSuggestions(results);
        } catch { /* ignore */ }
    };

    const handleLocationChange = (val: string) => {
        setPlaceOfBirth(val);
        setLocationCoords('');
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    return (
        <div className="flex flex-col items-start p-5 gap-4 bg-white rounded-[16px] w-full shadow-sm relative">
            <h4 className="font-sofia font-semibold text-[16px] leading-[24px] text-[#1A1A1A] w-full text-left">
                {t('tools.gemstoneFinder.birthDetails')}
            </h4>

            {/* Date of Birth */}
            <div className="flex flex-col gap-[9.5px] w-full pt-[4.5px]">
                <label className="font-poppins font-medium text-[12px] leading-[16px] text-[#757575] block">
                    {t('tools.gemstoneFinder.dateOfBirth')}
                </label>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger asChild>
                        <div className="w-full px-4 h-[40px] rounded-[12px] bg-[#F5F2F0]/50 border border-[#E7E0DA] flex items-center gap-[16px] cursor-pointer hover:bg-[#F5F2F0] transition-colors focus-within:ring-1 focus-within:ring-[#EBB863]">
                            <CalendarIcon size={16} className="text-[#EBB863] shrink-0" strokeWidth={1.5} />
                            <span className={`text-[14px] font-poppins ${dateOfBirth ? 'text-[#1A1A1A]' : 'text-[#757575]'}`}>
                                {dateOfBirth ? formatForDisplay(dateOfBirth, t) : t('tools.gemstoneFinder.selectDate')}
                            </span>
                        </div>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white z-[1100] rounded-[16px] shadow-lg border-none" align="start">
                        <Calendar
                            mode="single"
                            selected={dateOfBirth ? new Date(dateOfBirth) : undefined}
                            onSelect={(date) => {
                                if (date) {
                                    const year = date.getFullYear();
                                    const month = String(date.getMonth() + 1).padStart(2, '0');
                                    const day = String(date.getDate()).padStart(2, '0');
                                    setDateOfBirth(`${year}-${month}-${day}`);
                                    setCalendarOpen(false);
                                }
                            }}
                            className="rounded-[16px] border shadow-sm bg-white"
                            captionLayout="dropdown"
                        />
                    </PopoverContent>
                </Popover>
            </div>

            {/* Time of Birth */}
            <div className="flex flex-col gap-[9.5px] w-full pt-[4.5px]">
                <label className="font-poppins font-medium text-[12px] leading-[16px] text-[#757575] block">
                    {t('tools.gemstoneFinder.timeOfBirth')}
                </label>
                <TimeInputField
                    value={timeOfBirth}
                    onChange={setTimeOfBirth}
                    containerClassName="flex items-center gap-[16px] h-[40px] px-4 rounded-[12px] border border-[#E7E0DA] bg-[#F5F2F0]/50 focus-within:ring-1 focus-within:ring-[#EBB863] transition-colors"
                    iconClassName="text-[#EBB863] w-4 h-4"
                />
            </div>

            {/* Place of Birth */}
            <div className="flex flex-col gap-[9.5px] w-full pt-[4.5px] relative">
                <label className="font-poppins font-medium text-[12px] leading-[16px] text-[#757575] block">
                    {t('tools.gemstoneFinder.placeOfBirth')}
                </label>
                <div className="relative w-full">
                    <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#EBB863]" strokeWidth={1.5} />
                    <input
                        type="text"
                        value={placeOfBirth}
                        onChange={(e) => handleLocationChange(e.target.value)}
                        onFocus={() => setShowSuggestions(true)}
                        placeholder={t('tools.gemstoneFinder.searchLocation')}
                        className="w-full pl-[44px] pr-4 h-[40px] rounded-[12px] bg-[#F5F2F0]/50 border border-[#E7E0DA] text-[#1A1A1A] placeholder:text-[#757575] text-[14px] font-poppins focus:outline-none focus:ring-1 focus:ring-[#EBB863] transition-colors"
                        autoComplete="off"
                    />
                </div>
                {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute top-[72px] left-0 w-full bg-white border border-[#E7E0DA] rounded-[12px] shadow-lg z-[1200] max-h-[180px] overflow-y-auto">
                        {suggestions.map((s, i) => (
                            <div
                                key={i}
                                className="px-4 py-2.5 hover:bg-[#F5F2F0] cursor-pointer text-[13px] text-[#1A1A1A] border-b border-[#F5F2F0] last:border-0 font-poppins"
                                onClick={() => {
                                    setPlaceOfBirth(s.display_name);
                                    setLocationCoords(`${s.lat},${s.lon}`);
                                    setShowSuggestions(false);
                                }}
                            >
                                {s.display_name}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-[9.5px] w-full pt-[4.5px]">
                <label className="font-poppins font-medium text-[12px] leading-[16px] text-[#757575] block">
                    {t('tools.gemstoneFinder.gender')}
                </label>
                <div className="flex flex-row items-center gap-[10px] w-full">
                    <button
                        onClick={() => setGender('male')}
                        className={`flex-1 h-[40px] rounded-[12px] flex items-center justify-center text-[14px] font-poppins font-normal transition-colors border ${
                            gender === 'male'
                                ? 'bg-[#2A0B07] border-[#EBB863] text-[#EBB863]'
                                : 'bg-[#F5F2F0]/50 border-[#E7E0DA] text-[#757575]'
                        }`}
                    >
                        {t('tools.gemstoneFinder.male')}
                    </button>
                    <button
                        onClick={() => setGender('female')}
                        className={`flex-1 h-[40px] rounded-[12px] flex items-center justify-center text-[14px] font-poppins font-normal transition-colors border ${
                            gender === 'female'
                                ? 'bg-[#2A0B07] border-[#EBB863] text-[#EBB863]'
                                : 'bg-[#F5F2F0]/50 border-[#E7E0DA] text-[#757575]'
                        }`}
                    >
                        {t('tools.gemstoneFinder.female')}
                    </button>
                </div>
            </div>
        </div>
    );
}
