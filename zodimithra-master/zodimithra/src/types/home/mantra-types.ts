export interface MantraData {
    id: string;
    title: string;
    audio_url: string;
    transcript: string;
    duration: string;
    thumbnail: string;
    description?: string;
}

export interface DailyMantraResponse {
    data: MantraData;
}
