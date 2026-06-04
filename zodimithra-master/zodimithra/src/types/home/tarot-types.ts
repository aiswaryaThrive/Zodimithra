export interface TarotCardImages {
    classic: string;
    artwork: string;
    dark: string;
    ghibli: string;
}

export interface TarotCardBackImages {
    classic: string;
    dark: string;
    indigo_star: string;
    playing_blue: string;
    playing_red: string;
    ghibli_sun: string;
    ghibli_tree: string;
}

export interface TarotDailyCardResponse {
    status: number;
    response: {
        id: string;
        name: string;
        health: string;
        relationship: string;
        career: string;
        finance: string;
        card_image: TarotCardImages;
        card_images_back: TarotCardBackImages;
    };
    remaining_api_calls: number;
}

export interface TarotYesNoResponse {
    status: number;
    response: {
        id: string;
        name: string;
        direction: 'upright' | 'reversed';
        meaning: string;
        description: string;
        card_image: TarotCardImages;
        card_images_back: TarotCardBackImages;
    };
    remaining_api_calls: number;
}
