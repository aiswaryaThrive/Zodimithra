import { baseApi } from "@/config/base-api";
import { astrologyApiClient } from "@/config/api";
import axios from "axios";

import type { PanchangResponse } from "@/types/calendar/calendar-types";

export const calendarApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Calendar"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getPanchang: builder.query<
                PanchangResponse['data'],
                { datetime: string; coordinates: string; ayanamsa?: number; lang?: string }
            >({
                queryFn: async ({ datetime, coordinates, ayanamsa = 1, lang = "en" }) => {
                    try {
                        const url = `/astrology/panchang`;
                        const response = await astrologyApiClient.get(url, {
                            params: {
                                ayanamsa,
                                coordinates,
                                datetime,
                                la: lang,
                            },
                        });
                        return { data: response.data.data };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || "Failed to fetch panchang",
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
            getHolidays: builder.query<
                any[],
                { year: number; month: number; day: number; country: string }
            >({
                queryFn: async ({ year, month, day, country }) => {
                    try {
                        const response = await axios.get(`https://calendarific.com/api/v2/holidays`, {
                            params: {
                                api_key: "kgW9rRNII8hRkcFC43IKLyMwWrMoFrNL",
                                country,
                                year,
                                month,
                                day,
                            },
                        });
                        return { data: response.data?.response?.holidays || [] };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || "Failed to fetch holidays",
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
            getInauspiciousPeriod: builder.query<
                any,
                { datetime: string; coordinates: string; ayanamsa?: number; lang?: string }
            >({
                queryFn: async ({ datetime, coordinates, ayanamsa = 1, lang = "en" }) => {
                    try {
                        const url = `/astrology/inauspicious-period`;
                        const response = await astrologyApiClient.get(url, {
                            params: {
                                ayanamsa,
                                coordinates,
                                datetime,
                                la: lang,
                            },
                        });
                        return { data: response.data.data };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || "Failed to fetch inauspicious period",
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
            getAuspiciousPeriod: builder.query<
                any,
                { datetime: string; coordinates: string; ayanamsa?: number; lang?: string }
            >({
                queryFn: async ({ datetime, coordinates, ayanamsa = 1, lang = "en" }) => {
                    try {
                        const url = `/astrology/auspicious-period`;
                        const response = await astrologyApiClient.get(url, {
                            params: {
                                ayanamsa,
                                coordinates,
                                datetime,
                                la: lang,
                            },
                        });
                        return { data: response.data.data };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || "Failed to fetch auspicious period",
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
            getChart: builder.query<
                any,
                { datetime: string; coordinates: string; ayanamsa?: number; chart_type: string; chart_style: string; lang?: string }
            >({
                queryFn: async ({ datetime, coordinates, ayanamsa = 1, chart_type, chart_style, lang = "en" }) => {
                    try {
                        const url = `/astrology/chart`;
                        const response = await astrologyApiClient.get(url, {
                            params: {
                                ayanamsa,
                                coordinates,
                                datetime,
                                la: lang,
                                chart_type,
                                chart_style
                            },
                        });
                        if (typeof response.data === 'string') {
                            return { data: { svg: response.data } };
                        }
                        return { data: response.data?.data || response.data };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || `Failed to fetch ${chart_type} chart`,
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
            getPlanetPosition: builder.query<
                any,
                { datetime: string; coordinates: string; ayanamsa?: number; lang?: string }
            >({
                queryFn: async ({ datetime, coordinates, ayanamsa = 1, lang = "en" }) => {
                    try {
                        const url = `/astrology/planet-position`;
                        const response = await astrologyApiClient.get(url, {
                            params: {
                                ayanamsa,
                                coordinates,
                                datetime,
                                la: lang,
                            },
                        });
                        return { data: response.data.data };
                    } catch (error) {
                        return {
                            error: {
                                status: (error as any)?.response?.status || 500,
                                data: (error as any)?.response?.data || "Failed to fetch planet positions",
                            },
                        };
                    }
                },
                providesTags: ["Calendar"],
            }),
        }),
    });

export const { useGetPanchangQuery, useLazyGetPanchangQuery, useGetHolidaysQuery, useGetInauspiciousPeriodQuery, useGetAuspiciousPeriodQuery, useGetChartQuery, useGetPlanetPositionQuery } = calendarApi;
