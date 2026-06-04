import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ChevronLeft, Calendar as CalendarIcon, MapPin, Search } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useGenerateBabyNamesMutation } from '@/store/tools/api/tools-api';
import { getPanchangam, Observer, nakshatraNames } from '@ishubhamx/panchangam-js';
import { getTimezoneOffsetFromCoords } from '@/utils/common-utils';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import TimePicker from '@/components/common/TimePicker';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/love-calculator/lovecalculatorback.png";

const NAKSHATRA_TO_RASHI = [
    'Mesh', 'Mesh', 'Vrishabh', 'Vrishabh', 'Mithun', 'Mithun', 'Mithun',
    'Karka', 'Karka', 'Simha', 'Simha', 'Kanya', 'Kanya', 'Tula', 'Tula',
    'Tula', 'Vrishchik', 'Vrishchik', 'Dhanu', 'Dhanu', 'Makar', 'Makar',
    'Makar', 'Kumbh', 'Kumbh', 'Meen', 'Meen',
];

interface FormState {
    fatherName: string;
    motherName: string;
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
    gender: 'male' | 'female' | '';
}

export default function BabyNameFinderPage() {
    const { t, i18n } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const [generateBabyNames, { isLoading }] = useGenerateBabyNamesMutation();
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const debounceRef = useRef<any>(null);
    const { statusBarHeight, isNativeApp } = useNativeApp();


    const [form, setForm] = useState<FormState>({
        fatherName: '',
        motherName: '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
        gender: 'male',
    });

    const formatForUI = (dateString: string) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };

    const fetchSuggestions = async (query: string) => {
        if (!query || query.length < 3) { setSuggestions([]); return; }
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`
            );
            const results = await res.json();
            if (results.length === 0) {
                toast.error(t('tools.babyNameFinder.locationError'), { toastId: 'location-not-found' });
            }
            setSuggestions(results);
        } catch {
            // silently ignore
        }
    };

    const handleLocationChange = (val: string) => {
        setForm(f => ({ ...f, locationDisplay: val, locationCoords: '' }));
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    const isReady = !!(form.date && form.time && form.locationCoords && form.gender);

    const handleGenerate = async () => {
        try {
            const [lat, lon] = form.locationCoords.split(',');
            const tzInfo = getTimezoneOffsetFromCoords(lat, lon);
            const timezoneOffset = tzInfo ? Math.round(parseFloat(tzInfo.offset) * 60) : 0;

            const birthDate = new Date(`${form.date}T${form.time}`);
            const observer = new Observer(Number(lat), Number(lon), 0);
            const panchangam = getPanchangam(birthDate, observer, { timezoneOffset });

            const nakshatraIndex = panchangam.nakshatra;
            const nakshatra = nakshatraNames[nakshatraIndex];
            const rashi = NAKSHATRA_TO_RASHI[nakshatraIndex] ?? 'Mesh';

            const result = await generateBabyNames({
                fatherName: form.fatherName,
                motherName: form.motherName,
                date: form.date,
                time: form.time,
                locationCoords: form.locationCoords,
                gender: form.gender,
                nakshatra,
                rashi,
                locale: (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0],
            }).unwrap();
            navigate('/tools/baby-names/results', { state: { names: result.names } });
        } catch (error) {
            console.error('Failed to generate baby names:', error);
        }
    };

    const inputClass = 'w-full h-[48px] rounded-xl border border-[#efe5d5] bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37]';

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>

            {/* <header className="flex items-center gap-3 px-5 py-4 z-50  top-0 bg-bg-primary fixed w-full " style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                <button onClick={() => navigate(-1)} className="">
                    <ChevronLeft size={30} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary">{t('tools.babyNameFinder.title')}</p>
            </header> */}

            <AppBar
                title={t('tools.babyNameFinder.title')}
                subtitle={t('tools.babyNameFinder.title2')}
                showBackButton={true}
                image={CalendarBg}
                imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
            // backTo="/"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={18} className="text-[#301F17]" />
            //     </button>
            // }
            />

            <div className="px-5 mt-4 flex flex-col gap-4">
                <div className="bg-white rounded-[20px] p-5 flex flex-col gap-5">

                    {/* Parent Details */}
                    <div>
                        <h2 className="text-[16px] leading-6 font-normal font-serif text-[#1A1A1A] mb-4">
                            {t('tools.babyNameFinder.parentDetails')}
                        </h2>
                        <div className="space-y-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">{t('tools.babyNameFinder.fatherName')}</label>
                                <input
                                    style={{ textTransform: "capitalize" }}
                                    type="text"
                                    placeholder={t('tools.babyNameFinder.namePlaceholder')}
                                    className={`${inputClass} px-4`}
                                    value={form.fatherName}
                                    onChange={e => setForm(f => ({ ...f, fatherName: e.target.value }))}
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">{t('tools.babyNameFinder.motherName')}</label>
                                <input
                                    type="text"
                                    style={{ textTransform: "capitalize" }}
                                    placeholder={t('tools.babyNameFinder.namePlaceholder')}
                                    className={`${inputClass} px-4`}
                                    value={form.motherName}
                                    onChange={e => setForm(f => ({ ...f, motherName: e.target.value }))}
                                />
                            </div>
                        </div>
                    </div>


                    {/* Baby Details */}
                    <div>
                        <h2 className="text-[16px] leading-6 font-normal font-serif text-[#1A1A1A] mb-4">
                            {t('tools.babyNameFinder.babyDetails')}
                        </h2>
                        <div className="space-y-4">

                            {/* Date of Birth */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">
                                    {t('tools.babyNameFinder.dateOfBirth')}
                                </label>
                                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                    <PopoverTrigger asChild>
                                        <div className="relative cursor-pointer">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                                <CalendarIcon size={18} color='#D49E6A' />
                                            </span>
                                            <input
                                                type="text"
                                                placeholder={t('tools.babyNameFinder.selectDate')}
                                                value={form.date ? formatForUI(form.date) : ''}
                                                readOnly
                                                className={`${inputClass} pl-11 pr-4 cursor-pointer`}
                                                onClick={() => setCalendarOpen(true)}
                                            />
                                        </div>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={form.date ? new Date(form.date) : undefined}
                                            onSelect={date => {
                                                if (date) {
                                                    const d = new Date(date);
                                                    const y = d.getFullYear();
                                                    const m = String(d.getMonth() + 1).padStart(2, '0');
                                                    const day = String(d.getDate()).padStart(2, '0');
                                                    setForm(f => ({ ...f, date: `${y}-${m}-${day}` }));
                                                    setCalendarOpen(false);
                                                }
                                            }}
                                            className="rounded-md border shadow-sm bg-white"
                                            captionLayout="dropdown"
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {/* Time of Birth */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">{t('tools.babyNameFinder.timeOfBirth')}</label>
                                <TimePicker
                                    value={form.time}
                                    onChange={(val) => setForm(f => ({ ...f, time: val }))}
                                />
                            </div>

                            {/* Place of Birth */}
                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">{t('tools.babyNameFinder.placeOfBirth')}</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                        <MapPin size={18} color='#D49E6A' />
                                    </span>
                                    <input
                                        type="text"
                                        style={{ textTransform: "capitalize" }}
                                        placeholder={t('tools.babyNameFinder.searchLocation')}
                                        className={`${inputClass} pl-11 pr-4`}
                                        value={form.locationDisplay}
                                        onChange={e => handleLocationChange(e.target.value)}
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
                                                    setForm(f => ({
                                                        ...f,
                                                        locationDisplay: s.display_name,
                                                        locationCoords: `${s.lat},${s.lon}`,
                                                    }));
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
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">{t('tools.babyNameFinder.gender')}</label>
                                <div className="flex gap-3">
                                    {(['male', 'female'] as const).map(g => (
                                        <div
                                            key={g}
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => setForm(f => ({ ...f, gender: g }))}
                                            onKeyDown={e => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    setForm(f => ({ ...f, gender: g }));
                                                }
                                            }}
                                            className={`w-30 h-11 rounded-xl text-[14px] font-medium transition-colors border flex items-center justify-center cursor-pointer ${form.gender === g
                                                ? 'bg-[#2A0B07] border-[#D49E6A] text-white'
                                                : 'bg-transparent border-[#E7E0DA] text-text-primary'
                                                }`}
                                        >
                                            {t(`tools.babyNameFinder.${g}`)}
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    disabled={!isReady || isLoading}
                    onClick={handleGenerate}
                    className="w-full h-[52px]  rounded-xl bg-[#2A0B07] text-white font-medium text-xs shadow-lg tracking-wider flex items-center justify-center transition-all active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
                >
                    {isLoading ? t('tools.babyNameFinder.generating') : t('tools.babyNameFinder.generate')}
                </button>
            </div>
        </div>
    );
}
