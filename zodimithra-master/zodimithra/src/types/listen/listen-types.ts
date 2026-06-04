export interface ListenCategory {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    description: string | null;
    item_count: number;
    item_label: string | null;
    status: boolean;
    created_at: string;
    updated_at: string;
}

export interface ListenCategoryResponse {
    success: boolean;
    data: ListenCategory[];
}

export interface ListenItem {
    id: number;
    category_id: number;
    title: string;
    subtitle: string | null;
    author: string | null;
    thumbnail: string | null;
    audio_file: string | null;
    duration: number | null;
    play_count: number;
    language: string | null;
    type: string | null;
    is_popular: boolean;
    status: boolean;
    created_at: string;
    updated_at: string;
}

export interface ListenItemsResponse {
    success: boolean;
    category: ListenCategory;
    data: ListenItem[];
}

export interface ListenAudioItem {
    id: string;
    title: string;
    category: string;
    plays: number;
    duration: number | null;
    creatorName: string;
    language: string | null;
    creatorRole: string;
    thumbnail?: string;
    audio_file?: string;
}

