export interface Healer {
    id: number;
    name: string;
    image: string;
    cover_image: string;
    speciality: string;
    rating: number;
    rating_count: number;
    experience: string;
    total_sessions: string;
    languages: string[];
    services: { id: number; name: string; price: number }[];
    session_price: number | null;
}
