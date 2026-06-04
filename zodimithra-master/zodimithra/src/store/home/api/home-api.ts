import { baseApi } from "@/config/base-api";
import type {
    HoroscopePeriod,
    HoroscopeResponse,
    ZodiacInfoResponse,
} from "@/types/home/horoscope-types";
import type { DailyMantraResponse } from "@/types/home/mantra-types";
import type { TarotDailyCardResponse, TarotYesNoResponse } from "@/types/home/tarot-types";


export const homeApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Horoscope", "DailyMantra", "Specializations", "Astrovlogs"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getZodiacInfo: builder.query<ZodiacInfoResponse, void>({
                query: () => ({
                    url: "/zodiac",
                    method: "GET",
                }),
                providesTags: ["ZodiacSigns"],
            }),

            getVedikaHoroscope: builder.query<
                any,
                { rashi: string; period: HoroscopePeriod; lang?: string; date?: string; time?: string; latitude?: number; longitude?: number; timezone?: number }
            >({
                query: ({ rashi, period, lang, ...birthDetails }) => ({
                    url: `/vedika/prediction/${period}`,
                    method: "POST",
                    params: {
                        lang: lang ?? "en",
                    },
                    data: {
                        rashi: rashi.toLowerCase(),
                        lang: lang ?? "en",
                        ...birthDetails,
                    },
                }),
                providesTags: (_result, _error, { rashi, period }) => [
                    { type: "Horoscope", id: `vedika-${rashi}-${period}` },
                ],
            }),

            getDailyMantra: builder.query<DailyMantraResponse, void>({
                query: () => ({
                    url: "/daily-mantra",
                    method: "GET",
                }),
                providesTags: ["DailyMantra"],
            }),

            getSpecializations: builder.query<any[], void>({
                query: () => ({
                    url: "/specializations",
                    method: "GET",
                }),
                providesTags: ["Specializations"],
            }),

            getAstrovlogs: builder.query<any[], { search?: string } | void>({
                query: (args) => ({
                    url: "/astrovlogs",
                    method: "GET",
                    params: args?.search ? { search: args.search } : undefined,
                }),
                providesTags: ["Astrovlogs"],
            }),

            getTarotDailyCard: builder.query<TarotDailyCardResponse, { card_name: string; lang?: string }>({
                query: ({ card_name, lang = "en" }) => ({
                    url: "/tarot/card-of-day",
                    method: "GET",
                    params: { card_name, lang },
                }),
            }),

            getTarotYesNo: builder.query<TarotYesNoResponse, { card_name: string; direction?: "upright" | "reversed"; lang?: string }>({
                query: ({ card_name, lang = "en" }) => ({
                    url: "/tarot/yes-no",
                    method: "GET",
                    params: { card_name, lang },
                }),
            }),
        }),
    });

export const {
    useGetZodiacInfoQuery,
    useGetVedikaHoroscopeQuery,
    useGetDailyMantraQuery,
    useGetSpecializationsQuery,
    useGetAstrovlogsQuery,
    useGetTarotDailyCardQuery,
    useGetTarotYesNoQuery,
} = homeApi;
