import { baseApi } from "@/config/base-api";
import type {
    DhyanaConfigResponse,
    StartSessionRequest,
    StartSessionResponse,
    SessionActionResponse,
} from "@/types/well-being/dhyana-types";

export const dhyanaApi = baseApi
    .enhanceEndpoints({ addTagTypes: ["DhyanaConfig", "DhyanaSession"] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getDhyanaConfig: builder.query<DhyanaConfigResponse, void>({
                query: () => ({ url: "/dhyana/config", method: "GET" }),
                providesTags: ["DhyanaConfig"],
            }),
            startDhyanaSession: builder.mutation<StartSessionResponse, StartSessionRequest>({
                query: (body) => ({ url: "/dhyana/sessions/start", method: "POST", data: body }),
            }),
            completeDhyanaSession: builder.mutation<SessionActionResponse, number>({
                query: (sessionId) => ({
                    url: `/dhyana/sessions/${sessionId}/complete`,
                    method: "POST",
                }),
            }),
            stopDhyanaSession: builder.mutation<SessionActionResponse, number>({
                query: (sessionId) => ({
                    url: `/dhyana/sessions/${sessionId}/stop`,
                    method: "POST",
                }),
            }),
        }),
    });

export const {
    useGetDhyanaConfigQuery,
    useStartDhyanaSessionMutation,
    useCompleteDhyanaSessionMutation,
    useStopDhyanaSessionMutation,
} = dhyanaApi;
