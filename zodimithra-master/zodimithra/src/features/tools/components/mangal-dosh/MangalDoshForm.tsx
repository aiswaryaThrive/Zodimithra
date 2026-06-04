import { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import TimeInputField from '@/components/common/TimeInputField';

export interface MangalDoshFormData {
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
    gender: 'male' | 'female';
}

interface Props {
    onSubmit: (data: MangalDoshFormData) => void;
    isLoading: boolean;
    errorMsg?: string;
}

export default function MangalDoshForm({ onSubmit, isLoading, errorMsg }: Props) {
    const { t } = useTranslation();
    const [digits, setDigits] = useState(Array(8).fill(''));
    const [time, setTime] = useState('');
    const [locationDisplay, setLocationDisplay] = useState('');
    const [locationCoords, setLocationCoords] = useState('');
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const digitRefs = useRef<(HTMLInputElement | null)[]>([]);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleDigit = (i: number, val: string) => {
        if (!/^\d*$/.test(val)) return;
        const next = [...digits];
        next[i] = val.slice(-1);
        setDigits(next);
        if (val && i < 7) digitRefs.current[i + 1]?.focus();
    };

    const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !digits[i] && i > 0) {
            digitRefs.current[i - 1]?.focus();
        }
    };

    const getDate = () => {
        const d = digits.slice(0, 2).join('');
        const m = digits.slice(2, 4).join('');
        const y = digits.slice(4, 8).join('');
        if (d.length === 2 && m.length === 2 && y.length === 4) return `${y}-${m}-${d}`;
        return null;
    };

    const fetchSuggestions = async (query: string) => {
        if (!query || query.length < 3) { setSuggestions([]); return; }
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`);
            const results = await res.json();
            if (results.length === 0) {
                toast.error(t('tools.mangalDosh.locationError'), { toastId: 'location-not-found' });
            }
            setSuggestions(results);
        } catch { /* ignore */ }
    };

    const handleLocationChange = (val: string) => {
        setLocationDisplay(val);
        setLocationCoords('');
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    const isValid = digits.every(d => d !== '') && !!time && !!locationCoords;

    const handleSubmit = () => {
        const date = getDate();
        if (!date) return;
        onSubmit({ date, time, locationDisplay, locationCoords, gender });
    };

    const dboxClass = "w-full h-[41px] text-center rounded-[8px] bg-[#EDE6DD] text-[15px] font-semibold text-text-primary outline-none focus:ring-2 focus:ring-[#B07040]/40 border-0";

    const dbox = (idx: number) => (
        <input
            key={idx}
            ref={el => { digitRefs.current[idx] = el; }}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digits[idx]}
            onChange={e => handleDigit(idx, e.target.value)}
            onKeyDown={e => handleKeyDown(idx, e)}
            className={dboxClass}
        />
    );

    return (
        <div className="flex flex-col gap-3 px-4 pb-10">

            {/* Banner */}
            <div
                className="rounded-[18px] p-5"
                style={{ background: 'linear-gradient(135deg, #3B312D 0%, #A03F07 100%)' }}
            >
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#D4956A] mb-2 uppercase">{t('tools.mangalDosh.kundliAnalysis')}</p>
                <h1 className="text-[22px] font-serif font-bold text-white leading-snug mb-2">{t('tools.mangalDosh.title')}</h1>
                <p className="text-[12px] text-[#c5c5c5ff] leading-relaxed">
                    {t('tools.mangalDosh.subtitle')}
                </p>
            </div>

            {/* Error */}
            {errorMsg && (
                <div className="bg-red-50 text-red-500 text-[13px] p-3 rounded-xl border border-red-100">
                    {errorMsg}
                </div>
            )}

            {/* Info card */}
            <div className=" rounded-[22px] px-5 py-4 flex flex-row items-center gap-4 bg-[#FFF1B8] border border-[#ddd5cc] shadow-md">
                <span className="text-[28px] text-[#A03A18] leading-none shrink-0">♂</span>
                <div className="flex flex-col gap-1">
                    <p className="text-[15px] font-serif font-semibold text-text-primary">{t('tools.mangalDosh.whatIsTitle')}</p>
                    <p className="text-[12.5px] text-[#A07060] leading-relaxed">
                        {t('tools.mangalDosh.whatIsDesc')}
                    </p>
                </div>
            </div>

            {/* Form card */}
            <div className="bg-white rounded-[18px] px-5 pt-5 pb-6 shadow-sm flex flex-col gap-5">

                {/* Date of Birth */}
                <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-bold tracking-[0.15em] text-text-secondary uppercase">{t('tools.mangalDosh.dateOfBirth')}</p>
                    <div className="flex w-full justify-between">
                        <div className="flex gap-[6px] w-[23%]">{dbox(0)}{dbox(1)}</div>
                        <div className="flex gap-[6px] w-[23%]">{dbox(2)}{dbox(3)}</div>
                        <div className="flex gap-[6px] w-[48%]">{dbox(4)}{dbox(5)}{dbox(6)}{dbox(7)}</div>
                    </div>
                </div>

                {/* Time of Birth */}
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-[0.15em] text-text-secondary uppercase">{t('tools.mangalDosh.timeOfBirth')}</label>
                    <TimeInputField
                        value={time ? (() => {
                            const [h, m] = time.split(':');
                            const hour = parseInt(h);
                            const period = hour >= 12 ? 'PM' : 'AM';
                            const h12 = ((hour % 12) || 12).toString().padStart(2, '0');
                            return `${h12}:${m} ${period}`;
                        })() : ''}
                        onChange={(val) => {
                            if (!val) { setTime(''); return; }
                            const [hm, period] = val.split(' ');
                            const [h, m] = hm.split(':').map(Number);
                            const hour = period.toUpperCase() === 'AM' ? (h === 12 ? 0 : h) : (h === 12 ? 12 : h + 12);
                            setTime(`${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
                        }}
                        containerClassName="flex items-center gap-2 h-11 px-4 rounded-xl border bg-[#FDFAF7] focus-within:border-[#B07040] transition-colors border-[#E8DDD4]"
                        iconClassName="text-[#B07040]"
                    />
                </div>

                {/* Place of Birth */}
                <div className="flex flex-col gap-2 relative">
                    <label className="text-[10px] font-bold tracking-[0.15em] text-text-secondary uppercase">{t('tools.mangalDosh.placeOfBirth')}</label>
                    <div className="relative">
                        <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B07040]" />
                        <input
                            type="text"
                            placeholder={t('tools.mangalDosh.searchLocation')}
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E8DDD4] bg-[#FDFAF7] text-[14px] text-text-primary outline-none focus:border-[#B07040] placeholder:text-text-secondary/50"
                            value={locationDisplay}
                            onChange={e => handleLocationChange(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            autoComplete="off"
                        />
                    </div>
                    {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute top-[72px] left-0 w-full bg-white border border-[#E8DDD4] rounded-xl shadow-lg z-50 max-h-[180px] overflow-y-auto">
                            {suggestions.map((s, i) => (
                                <div
                                    key={i}
                                    className="px-4 py-3 hover:bg-[#FDF8F4] cursor-pointer text-[13px] text-text-primary border-b border-[#F0E8E0] last:border-0"
                                    onClick={() => {
                                        setLocationDisplay(s.display_name);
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
                <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-bold tracking-[0.15em] text-text-secondary uppercase">{t('tools.mangalDosh.gender')}</p>
                    <div className="flex gap-3">
                        {(['male', 'female'] as const).map(g => (
                            <div
                                key={g}
                                onClick={() => setGender(g)}
                                className={`flex-1 h-11 rounded-full text-[14px] font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${gender === g
                                    ? 'bg-[#6B1C10] text-white border border-[#683F27]'
                                    : 'border border-[#D4C8C0] text-text-secondary bg-transparent'
                                    }`}
                            >
                                <span>{g === 'male' ? '♂' : '♀'}</span>
                                <span className="capitalize">{t(`tools.mangalDosh.${g}`)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit */}
                <button
                    onClick={handleSubmit}
                    disabled={isLoading || !isValid}
                    className="w-full h-[51px] rounded-full bg-gradient-to-br from-[#2A0B07] to-[#2A0B07] text-white text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <span>{t('tools.mangalDosh.check')} {gender === 'male' ? '♂' : '♀'}</span>
                    )}
                </button>
            </div>
        </div>
    );
}
