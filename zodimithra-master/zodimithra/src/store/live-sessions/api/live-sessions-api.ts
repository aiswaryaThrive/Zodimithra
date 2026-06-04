import { baseApi } from "@/config/base-api";
import type { LiveSessionsResponse } from "@/types/live-sessions/live-sessions-types";

export const liveSessionsApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["LiveSessions"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getLiveSessions: builder.query<LiveSessionsResponse, { astrologer_id?: number | string } | void>({
                query: (params) => ({ 
                    url: "/live-sessions", 
                    method: "GET",
                    params: params || {}
                }),
                providesTags: ["LiveSessions"],
            }),
            getUpcomingSessions: builder.query<LiveSessionsResponse, void>({
                query: () => ({ url: "/live-sessions/upcoming", method: "GET" }),
                providesTags: ["LiveSessions"],
            }),
            getZoomSignature: builder.mutation<
                { signature: string; sdkKey: string },
                { meetingNumber: string | number; role: 0 | 1 }
            >({
                query: (body) => ({
                    url: "/zoom/signature",
                    method: "POST",
                    data: body,   // ← 'data' not 'body' for axios base query
                }),
            }),
        }),
    });

export const {
    useGetLiveSessionsQuery,
    useGetUpcomingSessionsQuery,
    useGetZoomSignatureMutation,
} = liveSessionsApi;
