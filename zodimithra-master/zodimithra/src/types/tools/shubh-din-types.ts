export interface ShubhDinRequest {
    occasion: string;
    lang?: string;
}

export interface ShubhDinDate {
    date: string;
    weekday: string;
    tithi: string;
    nakshatra: string;
    muhurat: string;
    stars: number;
}

export interface ShubhDinResponse {
    dates: ShubhDinDate[];
}
