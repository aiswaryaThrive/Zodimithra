/**
 * Maps Vedic rasi (Sanskrit) zodiac names to their Western zodiac equivalents.
 */
export const rasiToWestern: Record<string, string> = {
    // Sanskrit → Western
    Mesha: 'Aries',
    Vrishabha: 'Taurus',
    Mithuna: 'Gemini',
    Kataka: 'Cancer',
    Simha: 'Leo',
    Kanya: 'Virgo',
    Thula: 'Libra',
    Vrischika: 'Scorpio',
    Dhanus: 'Sagittarius',
    Makara: 'Capricorn',
    Kumbha: 'Aquarius',
    Meena: 'Pisces',
};

/**
 * Lucky data for Western zodiac signs.
 */
export const zodiacLuckyData: Record<string, { color: string; colorCode: string; number: number }> = {
    Aries: { color: 'Red', colorCode: '#FF1A1A', number: 1 },
    Taurus: { color: 'Pink', colorCode: '#FFC0CB', number: 6 },
    Gemini: { color: 'Yellow', colorCode: '#FFFF00', number: 5 },
    Cancer: { color: 'White', colorCode: '#FFFFFF', number: 2 },
    Leo: { color: 'Gold', colorCode: '#FFD700', number: 1 },
    Virgo: { color: 'Green', colorCode: '#008000', number: 3 },
    Libra: { color: 'Blue', colorCode: '#0000FF', number: 6 },
    Scorpio: { color: 'Black', colorCode: '#000000', number: 9 },
    Sagittarius: { color: 'Purple', colorCode: '#800080', number: 3 },
    Capricorn: { color: 'Brown', colorCode: '#8B4513', number: 4 },
    Aquarius: { color: 'Sky Blue', colorCode: '#87CEEB', number: 7 },
    Pisces: { color: 'Sea Green', colorCode: '#2E8B57', number: 3 },
};

/**
 * Converts a Vedic rasi name to its Western zodiac equivalent.
 * Returns the original name if no mapping is found.
 */
export const toWesternSign = (rasiName?: string): string => {
    if (!rasiName) return '—';
    return rasiToWestern[rasiName] ?? rasiName;
};
