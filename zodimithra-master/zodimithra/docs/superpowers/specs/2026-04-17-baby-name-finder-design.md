# Baby Name Finder — Design Spec

**Date:** 2026-04-17  
**Branch:** 29-baby-name-finder  
**Status:** Approved

---

## Overview

Add a dedicated Baby Name Finder page reachable from the Tools/Explore section. The page renders a form for parent and baby details. The "Generate Baby Names" button is wired for future API integration but does nothing yet.

---

## Routing

- New route: `/tools/baby-names` → `BabyNameFinderPage`
- Update `ToolsSection.tsx`: change Baby Names path from `/coming-soon` to `/tools/baby-names`
- Add import + route entry in `src/routes.tsx`

---

## Page Component

**File:** `src/features/tools/pages/BabyNameFinderPage.tsx`

Single page component — no sub-components needed (no reuse across features).

### Header
- Sticky top bar with `ChevronLeft` back button (`navigate(-1)`) and title "Baby Name Finder"
- Same style as `KundliMatchPage` header: `bg-[#F5ECE4]`, `z-20 sticky top-0`

### Form Card
One white card (`bg-white rounded-[20px] p-5`) containing both sections.

**Parent Details section**
- Section label: "Parent Details" (font-serif, text-text-primary)
- Father's Name: text input, placeholder "Enter name"
- Mother's Name: text input, placeholder "Enter name"

**Baby Details section**
- Section label: "Baby Details"
- Date of Birth: Popover + Calendar (shadcn), calendar icon, placeholder "Select date", formats as `DD/MM/YYYY` in display
- Time of Birth: `<input type="time">` with clock icon; uses `showPicker()` on click (same pattern as `PartnerInputCard`)
- Place of Birth: text input with MapPin icon + Nominatim autocomplete suggestions dropdown (same debounce + fetch pattern as `PartnerInputCard`)
- Gender: two pill toggle buttons — "Male" and "Female". Selected state: `bg-[#D4AF37] text-white rounded-full`, unselected: `bg-white border border-[#EFE5D5] text-text-primary rounded-full`. Default: no selection.

### Generate Button
- Full-width, `h-[52px]`, `bg-[#2E241E]`, white text, "Generate Baby Names"
- Disabled (opacity-60, pointer-events-none) when any required field is empty
- Required fields: date, time, locationCoords, gender (father/mother names are optional for disabling)
- On click: no-op for now (future API hook point)

---

## State Shape

```ts
{
  fatherName: string;
  motherName: string;
  date: string;        // "YYYY-MM-DD"
  time: string;        // "HH:MM"
  locationDisplay: string;
  locationCoords: string; // "lat,lon"
  gender: 'male' | 'female' | '';
}
```

---

## Styling

Follows the existing warm palette:
- Inputs: `border-[#efe5d5] bg-[#FDFBF7]`, focused: `border-[#D4AF37]`
- Icons: `text-[#D4AF37]`
- Card background: `bg-white`
- Page background: `bg-bg-primary`
- Button: `bg-[#2E241E] text-white`

---

## Out of Scope

- API integration (future)
- Results display (future)
- Form validation messages (future)
