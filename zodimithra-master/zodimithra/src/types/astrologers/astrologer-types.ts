export interface AstrologerPricing {
    id: number;
    astrologer_id: number;
    call_price: string;
    chat_price: string;
    video_price: string;
    created_at: string;
    updated_at: string;
}

export interface SpecializationResponse {
    id: number;
    name: string;
    slug: string;
}

export interface AstrologerResponse {
    id: number;
    name: string;
    email: string | null;
    phone: string;
    image?: string | null;
    bio: string | null;
    experience: string | null;
    gender: string | null;
    rating: string;
    availability_status: "online" | "offline";
    total_sessions: number;
    price_per_minute: string;
    onboarding_completed: boolean;
    is_live: boolean;
    is_popular: boolean;
    is_verified: boolean;
    is_online: boolean;
    specializations: string[];
    languages: string[];
    pricing: AstrologerPricing | null;
    image_url?: string;
}

export interface AstrologersListResponse {
    data: AstrologerResponse[];
}
