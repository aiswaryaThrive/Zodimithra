export interface WellbeingCategory {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    icon: string | null;
    description: string | null;
    status: boolean;
    created_at: string;
    updated_at: string;
}

export interface WellbeingCategoryResponse {
    success: boolean;
    data: WellbeingCategory[];
}
