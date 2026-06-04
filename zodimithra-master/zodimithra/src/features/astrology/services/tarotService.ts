import apiClient from '@/config/api';

export interface TarotCard {
    id: number;
    name: string;
}

export const getAllTarotCards = async (): Promise<TarotCard[]> => {
    const response = await apiClient.get('/tarot/cards');
    return response.data.data;
};

export const getTarotDailyCardData = async (cardName: string, lang: string = 'en') => {
    const response = await apiClient.get('/tarot/card-of-day', {
        params: { card_name: cardName, lang },
    });
    return response.data;
};

export const getTarotYesNoData = async (
    cardName: string,
    direction?: 'upright' | 'reversed',
    lang: string = 'en'
) => {
    const response = await apiClient.get('/tarot/yes-no', {
        params: { card_name: cardName, ...(direction ? { direction } : {}), lang },
    });
    return response.data;
};

export const getDailyDraw = async () => {
    try {
        const response = await apiClient.get('/tarot/daily-draw');
        return response.data;
    } catch (error) {
        console.error('Error fetching tarot reading:', error);
        throw error;
    }
};
