export interface DhyanaBgMusic {
    id: number;
    name: string;
    slug: string;
    icon_url: string;
    audio_url: string;
    sort_order: number;
    category: 'guided' | 'unguided';
}

export interface DhyanaVocalGuide {
    id: number;
    name: string;
    audio_url: string;
}

export interface DhyanaConfig {
    bg_music: DhyanaBgMusic[];
    vocal_guide: DhyanaVocalGuide | null;
    durations: number[];
}

export interface DhyanaConfigResponse {
    status: boolean;
    data: DhyanaConfig;
}

export interface StartSessionRequest {
    session_type: 'guided' | 'unguided';
    bg_music_id: number;
    duration_minutes: number;
}

export interface StartSessionResponse {
    status: boolean;
    session_id: number;
}

export interface SessionActionResponse {
    status: boolean;
    data: {
        id: number;
        is_completed: boolean;
        ended_at: string;
    };
}
