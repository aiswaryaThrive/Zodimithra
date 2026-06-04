/**
 * Utility functions for astrological calculations.
 */

/**
 * Calculates the Julian Date for a given Date object.
 * @param date The Date object.
 * @returns The Julian Date.
 */
export const getJulianDate = (date: Date): number => {
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();
    const seconds = date.getUTCSeconds();

    let Y = year;
    let M = month;

    if (M <= 2) {
        Y -= 1;
        M += 12;
    }

    const A = Math.floor(Y / 100);
    const B = 2 - A + Math.floor(A / 4);

    const JD =
        Math.floor(365.25 * (Y + 4716)) +
        Math.floor(30.6001 * (M + 1)) +
        day +
        B -
        1524.5 +
        (hours + minutes / 60 + seconds / 3600) / 24;

    return JD;
};

/**
 * Calculates the Lahiri Ayanamsha for a given date.
 * Formula: 23.85944 + 0.01396 * T
 * where T is centuries since J2000.0
 * @param date The Date object.
 * @returns The Ayanamsha in decimal degrees.
 */
export const calculateLahiriAyanamsha = (date: Date): number => {
    const JD = getJulianDate(date);
    const T = (JD - 2451545.0) / 36525.0;

    // Lahiri Ayanamsha formula: 23.85944 + 1.396042 * T + 0.000308 * T^2
    // Higher precision version
    const ayanamsha = 23.85944 + 1.396042 * T + 0.000308 * Math.pow(T, 2);

    return ayanamsha;
};

/**
 * Derives the Western zodiac sign from a date of birth string.
 * This is the authoritative calculation — use this instead of relying on stored zodiac_sign.
 */
export const getZodiacSign = (dateString: string): string => {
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

/**
 * Formats decimal degrees into Degrees, Minutes, Seconds (DMS) format.
 * @param decimalDegrees The degrees in decimal format.
 * @returns A string in DMS format (e.g., 23° 51' 11").
 */
export const formatDegreesToDMS = (decimalDegrees: number): string => {
    const degrees = Math.floor(decimalDegrees);
    const totalMinutes = (decimalDegrees - degrees) * 60;
    const minutes = Math.floor(totalMinutes);
    const seconds = Math.round((totalMinutes - minutes) * 60);

    return `${degrees}° ${minutes}' ${seconds}"`;
};
