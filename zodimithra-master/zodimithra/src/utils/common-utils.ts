import { format, isToday, isTomorrow, differenceInHours, differenceInMinutes, differenceInDays, differenceInMonths } from 'date-fns';
import { toast } from 'react-toastify';
import moment from "moment-timezone";
import tzLookup from "tz-lookup";
import { getPanchangam, Observer, tithiNames, nakshatraNames }
    from '@ishubhamx/panchangam-js';

export const formatPlays = (num: number) => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
};

export const formatDuration = (totalSeconds: number) => {
    if (totalSeconds === null || totalSeconds === undefined) return '0:00';
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};
export const formatMinutesToDuration = (totalMinutes: number) => {
    if (totalMinutes === null || totalMinutes === undefined) return '0 mins';

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) {
        return `${minutes} min${minutes !== 1 ? 's' : ''}`;
    }

    if (minutes === 0) {
        return `${hours} hr${hours !== 1 ? 's' : ''}`;
    }

    return `${hours} hr${hours !== 1 ? 's' : ''} ${minutes} min${minutes !== 1 ? 's' : ''}`;
};

export function formatStartDate(dateStr: string | null) {
    if (!dateStr) return undefined;
    try {
        // Assume dateStr is either ISO or a parsable format. If it's returning Y-m-d H:i, Date() usually parses it fine if we replace space with T or just pass it in.
        // Convert '2025-09-29 14:00' to ISO to be safe for Safari:
        const safeStr = dateStr.replace(' ', 'T');
        const date = new Date(safeStr);
        if (isNaN(date.getTime())) return undefined;

        const time = format(date, 'h:mm a');
        if (isToday(date)) return `Today, ${time}`;
        if (isTomorrow(date)) return `Tomorrow, ${time}`;
        return format(date, 'MMM d, h:mm a');
    } catch {
        return undefined;
    }
}

export function getStartInBadge(dateStr: string | null) {
    if (!dateStr) return null;
    try {
        const safeStr = dateStr.replace(' ', 'T');
        const date = new Date(safeStr);
        if (isNaN(date.getTime())) return null;

        const now = new Date();

        const months = differenceInMonths(date, now);
        if (months > 0) return `Start in ${months} month${months > 1 ? 's' : ''}`;

        const days = differenceInDays(date, now);
        if (days > 0) return `Start in ${days} day${days > 1 ? 's' : ''}`;

        const hrs = differenceInHours(date, now);
        if (hrs > 0) return `Start in ${hrs} hr`;

        const mins = differenceInMinutes(date, now);
        if (mins > 0) return `Start in ${mins} min`;

        return 'Starting soon';
    } catch {
        return null;
    }
}

export const fetchCoordinates = async (place: string): Promise<{ latitude: string; longitude: string } | null> => {
    try {
        const res = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(place)}&format=json`,
            { headers: { "User-Agent": "zodimithra" } }
        );
        const data = await res.json();
        if (data && data.length > 0) {
            return {
                latitude: parseFloat(data[0].lat).toFixed(2),
                longitude: parseFloat(data[0].lon).toFixed(2)
            };
        }
        toast.error('Your birth place is incorrect. Please update birth place in profile', { toastId: 'location-not-found' });
        return null;
    } catch (err) {
        console.error("Failed to fetch coordinates:", err);
        return null;
    }
};

export function getTimezoneOffsetFromCoords(lat: string, lon: string) {
    try {
        const timezone = tzLookup(Number(lat), Number(lon)); // get timezone name

        const offset = moment.tz(timezone).utcOffset() / 60; // convert to hours

        const formattedOffset = offset > 0 ? `+${offset}` : `${offset}`;

        return {
            timezone,
            offset: formattedOffset
        };

    } catch (error) {
        console.error("Timezone lookup failed:", error);
        return null;
    }
}

export const fmt = {
    duration(s: number | null) {
        if (!s) return null;
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = Math.floor(s % 60);

        if (h > 0) return m > 0 ? `${h} hr ${m} min` : `${h} hr`;
        if (m > 0) return `${m} min`;
        return `${sec} sec`;
    },
    views(n: number) {
        if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
        if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
        return `${n}`;
    },
    date(d: string | null) {
        if (!d) return '';
        return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    },
    time(s: number) {
        if (!isFinite(s)) return '0:00';
        const m = Math.floor(s / 60), sec = Math.floor(s % 60);
        return `${m}:${sec.toString().padStart(2, '0')}`;
    },
};

export const getHinduCalendarData = () => {
    const observer = new Observer(9.9312, 76.2673, 10); // Kochi

    const data = getPanchangam(new Date(), observer, {
        timezoneOffset: 330
    });

    return {
        tithi: tithiNames[data.tithi],
        nakshatra: nakshatraNames[data.nakshatra],
        paksha: data.paksha,
        month: data.masa.name,
        vikram: data.samvat?.vikram,   // Extract vikram safely
        shaka: data.samvat?.shaka,
        sunrise: data.sunrise,
        sunset: data.sunset
    };
};

export const getPanchangamForCoordinates = (
    date: Date,
    coordinates: string,
    defaultTimezoneOffset = 330
) => {
    const [latitude, longitude] = coordinates.split(',').map(Number);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        return null;
    }

    const timezoneInfo = getTimezoneOffsetFromCoords(String(latitude), String(longitude));
    const timezoneOffset = timezoneInfo ? Math.round(parseFloat(timezoneInfo.offset) * 60) : defaultTimezoneOffset;

    return getPanchangam(date, new Observer(latitude, longitude, 0), {
        timezoneOffset,
    });
};
