import { baseApi } from "@/config/base-api";

export const slotsApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["ServiceSlot"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getAvailableDates: builder.query<string[], { service_type: string; service_id?: number; creator_id?: number }>({
                query: (params) => ({
                    url: "/service-available-dates",
                    method: "GET",
                    params,
                }),
                providesTags: ["ServiceSlot"],
            }),
            getAvailableSlots: builder.query<any[], { service_type: string; service_id?: number; date: string; creator_id?: number }>({
                query: (params) => ({
                    url: "/service-slots",
                    method: "GET",
                    params,
                }),
                providesTags: ["ServiceSlot"],
            }),
            createAdminAvailability: builder.mutation<any, any>({
                query: (data) => ({
                    url: "/admin/service-availabilities",
                    method: "POST",
                    body: data,
                }),
                invalidatesTags: ["ServiceSlot"],
            }),
        }),
    });

export const { 
    useGetAvailableDatesQuery, 
    useGetAvailableSlotsQuery,
    useCreateAdminAvailabilityMutation,
} = slotsApi;
