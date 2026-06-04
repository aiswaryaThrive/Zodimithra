export interface PanchangLord {
    id: number;
    name: string;
    vedic_name: string;
}

export interface PanchangNakshatra {
    id: number;
    name: string;
    lord: PanchangLord;
    start: string;
    end: string;
}

export interface PanchangTithi {
    id: number;
    index: number;
    name: string;
    paksha: string;
    start: string;
    end: string;
}

export interface PanchangKarana {
    id: number;
    index: number;
    name: string;
    start: string;
    end: string;
}

export interface PanchangYoga {
    id: number;
    name: string;
    start: string;
    end: string;
}

export interface PanchangData {
    vaara: string;
    nakshatra: PanchangNakshatra[];
    tithi: PanchangTithi[];
    karana: PanchangKarana[];
    yoga: PanchangYoga[];
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
}

export interface PanchangResponse {
    status: string;
    data: PanchangData;
}

export interface MuhuratPeriod {
    start: string;
    end: string;
}

export interface MuhuratItem {
    id: number;
    name: string;
    type: string;
    period: MuhuratPeriod[];
}

export interface InauspiciousData {
    muhurat: MuhuratItem[];
}

export interface AuspiciousData {
    muhurat: MuhuratItem[];
}
