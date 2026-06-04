import { baseApi } from "@/config/base-api";
import type { BabyNamesRequest, BabyNamesResponse } from '@/types/tools/baby-names-types';
import type { ShubhDinRequest, ShubhDinResponse } from '@/types/tools/shubh-din-types';

export interface NumerologyCalculateRequest {
    name: string;
    dob: string;
    time: string;
}

export interface NumerologyNumberResult {
    number: number;
    title?: string;
    description: string;
}

export interface NumerologyCalculateResponse {
    status: boolean;
    data: {
        life_path: NumerologyNumberResult;
        birthday: NumerologyNumberResult;
        personality: NumerologyNumberResult;
    };
}

export const toolsApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Tools"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getKundliMatch: builder.query<any, {
                girl_coordinates: string;
                girl_dob: string;
                boy_coordinates: string;
                boy_dob: string;
                la?: string;
                ayanamsa?: string | number;
            }>({
                query: (params) => ({
                    url: "/astrology/kundli-matching",
                    method: "GET",
                    params: {
                        ayanamsa: params.ayanamsa || "1",
                        ...params,
                        la: params.la || 'en'
                    },
                }),
            }),
            loveCalculator: builder.mutation<
                { percentage: number; breakdown: { title: string; value: number }[]; label: string },
                { partner1_name: string; partner1_gender: string; partner2_name: string; partner2_gender: string }
            >({
                query: (body) => ({
                    url: '/love-calculator',
                    method: 'POST',
                    data: body,
                }),
            }),
            getVedikaKundliMatch: builder.mutation<any, {
                male: { datetime: string; latitude: number; longitude: number; timezone: string; gender?: string };
                female: { datetime: string; latitude: number; longitude: number; timezone: string; gender?: string };
            }>({
                query: (body) => ({
                    url: '/vedika/kundali-matching',
                    method: 'POST',
                    data: body,
                }),
            }),
            getMangalDosh: builder.mutation<any, {
                datetime: string;
                latitude: number;
                longitude: number;
                timezone: string;
            }>({
                query: (body) => ({
                    url: '/vedika/mangal-dosha',
                    method: 'POST',
                    data: body,
                }),
            }),
            generateBabyNames: builder.mutation<BabyNamesResponse, BabyNamesRequest>({
                query: (body) => ({
                    url: '/baby-names/generate',
                    method: 'POST',
                    data: body,
                }),
            }),
            generateShubhDin: builder.mutation<ShubhDinResponse, ShubhDinRequest>({
                query: (body) => ({
                    url: '/shubh-din/generate',
                    method: 'POST',
                    data: body,
                }),
            }),
            calculateNumerology: builder.mutation<NumerologyCalculateResponse, NumerologyCalculateRequest>({
                query: (body) => ({
                    url: '/numerology/calculate',
                    method: 'POST',
                    data: body,
                }),
            }),
        }),
    });

export const {
    useLazyGetKundliMatchQuery,
    useLoveCalculatorMutation,
    useGetVedikaKundliMatchMutation,
    useGetMangalDoshMutation,
    useGenerateBabyNamesMutation,
    useGenerateShubhDinMutation,
    useCalculateNumerologyMutation,
} = toolsApi;
