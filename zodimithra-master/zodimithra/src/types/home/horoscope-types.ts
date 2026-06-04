export type HoroscopePeriod = 'daily' | 'weekly' | 'yearly';

export interface HoroscopeData {
    date: string;
    period: string;
    sign: string;
    horoscope: string;
}

export interface HoroscopeResponse {
    data: HoroscopeData;
}

export interface ZodiacInfoResponse {
    sign: string;
    description: string;
}
