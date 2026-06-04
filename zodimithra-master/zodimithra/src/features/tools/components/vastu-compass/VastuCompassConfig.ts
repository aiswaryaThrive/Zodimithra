export type VastuStatus = 'auspicious' | 'neutral' | 'avoid';

export interface VastuRange {
    min: number;
    max: number;
    label: string;
    message?: string;
    tip?: string;
}

export interface RoomConfig {
    id: string;
    label: string;
    icon: string;
    auspicious: VastuRange[];
    neutral: VastuRange[];
    avoid: VastuRange[];
    tip: string;
}

export const VASTU_ROOMS: Record<string, RoomConfig> = {
    bedroom: {
        id: 'bedroom',
        label: 'Bedroom',
        icon: '🛏️',
        auspicious: [{ min: 225, max: 315, label: 'SW-NW' }],
        neutral: [{ min: 135, max: 225, label: 'SE-SW' }],
        avoid: [
            { min: 0, max: 135, label: 'N-SE' },
            { min: 315, max: 360, label: 'NW-N' }
        ],
        tip: 'The ideal direction for a Bedroom according to Vastu Shastra is South-West. This promotes stability, rest, and positive energy flow.',
    },
    kitchen: {
        id: 'kitchen',
        label: 'Kitchen',
        icon: '🍳',
        auspicious: [{ min: 112.5, max: 157.5, label: 'SE' }],
        neutral: [{ min: 292.5, max: 337.5, label: 'NW' }],
        avoid: [
            { min: 0, max: 112.5, label: 'N-E' },
            { min: 157.5, max: 292.5, label: 'S-W' },
            { min: 337.5, max: 360, label: 'NW-N' }
        ],
        tip: 'The ideal direction for a Kitchen is South-East (Agni Kund). North-West is the second best option. Avoid North-East to prevent health issues.',
    },
    pujaRoom: {
        id: 'pujaRoom',
        label: 'Puja Room',
        icon: '🪔',
        auspicious: [{ min: 22.5, max: 112.5, label: 'NE-E' }],
        neutral: [
            { min: 337.5, max: 360, label: 'N' },
            { min: 0, max: 22.5, label: 'N' }
        ],
        avoid: [{ min: 112.5, max: 337.5, label: 'SE-NW' }],
        tip: 'The ideal direction for a Puja Room is North-East. The idols should face East or West for prosperity.',
    },
    livingRoom: {
        id: 'livingRoom',
        label: 'Living Room',
        icon: '🛋️',
        auspicious: [{ min: 22.5, max: 112.5, label: 'NE-E' }],
        neutral: [
            { min: 292.5, max: 360, label: 'NW-N' },
            { min: 0, max: 22.5, label: 'N' }
        ],
        avoid: [{ min: 112.5, max: 292.5, label: 'SE-W' }],
        tip: 'Living rooms should ideally be in the East or North. This encourages positive social interactions and harmony.',
    },
    bathroom: {
        id: 'bathroom',
        label: 'Bathroom',
        icon: '🛁',
        auspicious: [],
        neutral: [],
        avoid: [],
        tip: ''
    }
};

export function buildVastuRoomsFromApi(apiRules: any[], isSearching: boolean = false): Record<string, RoomConfig> {
    const baseRooms = JSON.parse(JSON.stringify(VASTU_ROOMS)) as Record<string, RoomConfig>;
    const rooms: Record<string, RoomConfig> = {};

    for (const rule of apiRules) {
        const roomId = rule.room_type; // e.g., 'bedroom', 'kitchen', 'bathroom'
        
        if (!rooms[roomId]) {
            if (baseRooms[roomId]) {
                rooms[roomId] = { ...baseRooms[roomId], auspicious: [], neutral: [], avoid: [] };
            } else {
                rooms[roomId] = {
                    id: roomId,
                    label: roomId.charAt(0).toUpperCase() + roomId.slice(1).replace(/([A-Z])/g, ' $1').trim(),
                    icon: '🏠', // default icon
                    auspicious: [],
                    neutral: [],
                    avoid: [],
                    tip: ''
                };
            }
        }

        const range: VastuRange = {
            min: parseFloat(rule.min_degree),
            max: parseFloat(rule.max_degree),
            label: rule.direction,
            message: rule.message,
            tip: rule.tip
        };

        if (rule.type === 'auspicious') rooms[roomId].auspicious.push(range);
        else if (rule.type === 'neutral') rooms[roomId].neutral.push(range);
        else if (rule.type === 'avoid') rooms[roomId].avoid.push(range);
    }

    // Hand back the active rooms. If no search, also pad missing default rooms with empty data so the UI remains stable.
    if (!isSearching) {
        for (const key in baseRooms) {
            if (!rooms[key]) {
                rooms[key] = { ...baseRooms[key], auspicious: [], neutral: [], avoid: [] };
            }
        }
    }

    return rooms;
}

export function getVastuStatusAndMessage(room: RoomConfig, degree: number): { status: VastuStatus, message: string, tip: string } {
    const d = (degree % 360 + 360) % 360;

    const allRanges = [
        ...room.auspicious.map(r => ({ ...r, status: 'auspicious' as VastuStatus })),
        ...room.neutral.map(r => ({ ...r, status: 'neutral' as VastuStatus })),
        ...room.avoid.map(r => ({ ...r, status: 'avoid' as VastuStatus }))
    ];

    for (const range of allRanges) {
        // Handle wrap-around like 337.5 to 22.5
        if (range.min > range.max) {
             if (d >= range.min || d <= range.max) {
                 return { status: range.status, message: range.message || '', tip: range.tip || room.tip };
             }
        } else {
             if (d >= range.min && d <= range.max) {
                 return { status: range.status, message: range.message || '', tip: range.tip || room.tip };
             }
        }
    }
    
    return { status: 'avoid', message: 'Avoid this direction if possible', tip: room.tip };
}

export function getCardinalDirection(degree: number): string {
    const d = (degree % 360 + 360) % 360;
    if (d >= 337.5 || d < 22.5) return 'N';
    if (d >= 22.5 && d < 67.5) return 'NE';
    if (d >= 67.5 && d < 112.5) return 'E';
    if (d >= 112.5 && d < 157.5) return 'SE';
    if (d >= 157.5 && d < 202.5) return 'S';
    if (d >= 202.5 && d < 247.5) return 'SW';
    if (d >= 247.5 && d < 292.5) return 'W';
    if (d >= 292.5 && d < 337.5) return 'NW';
    return '';
}
