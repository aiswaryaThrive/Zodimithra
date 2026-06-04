export interface MantraAstrologerUser {
    id: number;
    name: string;
    image: string | null;
}

export interface MantraAstrologer {
    id: number;
    name: string;
    image: string | null;
    role: string | null;
    user?: MantraAstrologerUser;
}

export interface MantraCategory {
    id: number;
    name: string;
}

export interface Mantra {
    id: number;
    title: string;
    subtitle: string | null;
    language: string | null
    audio_file: string | null;
    audio_file_url: string | null;
    thumbnail: string | null;
    thumbnail_url: string | null;
    play_count: number;
    duration: number | null;
    is_popular: boolean;
    astrologer_id: number;
    astrologer: MantraAstrologer;
    categories: MantraCategory[];
}

/** Laravel paginated response shape */
export interface MantrasPagedResponse {
    current_page: number;
    data: Mantra[];
    total: number;
    per_page: number;
    last_page: number;
}

/** Legacy alias kept for compatibility */
export type MantrasResponse = MantrasPagedResponse;
