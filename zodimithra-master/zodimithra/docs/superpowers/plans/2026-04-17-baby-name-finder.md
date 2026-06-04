# Baby Name Finder Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Baby Name Finder form page accessible from the Tools/Explore section, matching the provided UI mockup.

**Architecture:** Single `BabyNameFinderPage.tsx` page component (no sub-components) with local state for form fields, reusing existing shadcn Calendar/Popover and the Nominatim location search pattern from `PartnerInputCard`. The Generate button is a no-op placeholder for future API wiring.

**Tech Stack:** React, TypeScript, Tailwind CSS, React Router v6, shadcn Popover + Calendar, Lucide icons, Nominatim OpenStreetMap API for location autocomplete.

---

### Task 1: Create BabyNameFinderPage

**Files:**
- Create: `src/features/tools/pages/BabyNameFinderPage.tsx`

- [ ] **Step 1: Create the page component**

Create `src/features/tools/pages/BabyNameFinderPage.tsx` with the full implementation:

```tsx
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';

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
    const navigate = useNavigate();
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const debounceRef = useRef<any>(null);

    const [form, setForm] = useState<FormState>({
        fatherName: '',
        motherName: '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
        gender: '',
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
            setSuggestions(await res.json());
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

    const inputClass = 'w-full h-[48px] rounded-xl border border-[#efe5d5] bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37]';

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10">
            <style>{`
                input[type="time"]::-webkit-calendar-picker-indicator {
                    display: none;
                    -webkit-appearance: none;
                }
            `}</style>

            <header className="flex items-center gap-3 px-5 py-4 z-20 sticky top-0 bg-[#F5ECE4]">
                <button onClick={() => navigate(-1)} className="p-1">
                    <ChevronLeft size={28} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary">Baby Name Finder</p>
            </header>

            <div className="px-5 mt-4 flex flex-col gap-4">
                <div className="bg-white rounded-[20px] p-5 flex flex-col gap-5">

                    {/* Parent Details */}
                    <div>
                        <h2 className="text-[15px] font-serif text-text-primary mb-4">Parent Details</h2>
                        <div className="space-y-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Father's Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter name"
                                    className={`${inputClass} px-4`}
                                    value={form.fatherName}
                                    onChange={e => setForm(f => ({ ...f, fatherName: e.target.value }))}
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Mother's Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter name"
                                    className={`${inputClass} px-4`}
                                    value={form.motherName}
                                    onChange={e => setForm(f => ({ ...f, motherName: e.target.value }))}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Baby Details */}
                    <div>
                        <h2 className="text-[15px] font-serif text-text-primary mb-4">Baby Details</h2>
                        <div className="space-y-4">

                            {/* Date of Birth */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Date of Birth</label>
                                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                    <PopoverTrigger asChild>
                                        <div className="relative cursor-pointer">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                                <CalendarIcon size={18} />
                                            </span>
                                            <input
                                                type="text"
                                                placeholder="Select date"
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
                                <label className="text-[13px] text-text-secondary font-medium">Time of Birth</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37] pointer-events-none">
                                        <Clock size={18} />
                                    </span>
                                    <input
                                        type="time"
                                        className={`${inputClass} pl-11 pr-4 cursor-pointer`}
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
                                </div>
                            </div>

                            {/* Place of Birth */}
                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-[13px] text-text-secondary font-medium">Place of Birth</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                        <MapPin size={18} />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Search location"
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
                                <label className="text-[13px] text-text-secondary font-medium">Gender</label>
                                <div className="flex gap-3">
                                    {(['male', 'female'] as const).map(g => (
                                        <button
                                            key={g}
                                            onClick={() => setForm(f => ({ ...f, gender: g }))}
                                            className={`px-6 py-2.5 rounded-full text-[14px] font-medium transition-colors capitalize ${
                                                form.gender === g
                                                    ? 'bg-[#D4AF37] text-white'
                                                    : 'bg-white border border-[#EFE5D5] text-text-primary'
                                            }`}
                                        >
                                            {g.charAt(0).toUpperCase() + g.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    disabled={!isReady}
                    className="w-full h-[52px] font-serif rounded-xl bg-[#2E241E] text-white font-medium text-sm shadow-lg tracking-wider flex items-center justify-center transition-all active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
                >
                    Generate Baby Names
                </button>
            </div>
        </div>
    );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /Users/aseebshibin/howin-pro/zodimithra && npx tsc --noEmit 2>&1 | head -30
```

Expected: no errors related to `BabyNameFinderPage.tsx`

- [ ] **Step 3: Commit**

```bash
git add src/features/tools/pages/BabyNameFinderPage.tsx
git commit -m "feat: add BabyNameFinderPage form UI"
```

---

### Task 2: Wire routing

**Files:**
- Modify: `src/routes.tsx`
- Modify: `src/features/tools/components/ToolsSection.tsx`

- [ ] **Step 1: Add route in routes.tsx**

Add the import near the other tools page imports (around line 16):

```ts
import BabyNameFinderPage from './features/tools/pages/BabyNameFinderPage';
```

Add the route entry inside the `MainLayout` children array, after the `vastu-compass` route (around line 167):

```ts
{
    path: 'tools/baby-names',
    element: <BabyNameFinderPage />,
},
```

- [ ] **Step 2: Update ToolsSection path**

In `src/features/tools/components/ToolsSection.tsx`, change line 18 from:

```ts
{ label: 'Baby Names', icon: babyNamesImg, path: "/coming-soon" },
```

to:

```ts
{ label: 'Baby Names', icon: babyNamesImg, path: "/tools/baby-names" },
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
cd /Users/aseebshibin/howin-pro/zodimithra && npx tsc --noEmit 2>&1 | head -30
```

Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add src/routes.tsx src/features/tools/components/ToolsSection.tsx
git commit -m "feat: route Baby Names card to /tools/baby-names"
```
