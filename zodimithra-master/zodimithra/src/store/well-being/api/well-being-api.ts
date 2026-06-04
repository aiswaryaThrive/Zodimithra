import { baseApi } from "@/config/base-api";

export const wellBeingApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Wellbeing", "Healer"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getHealingServices: builder.query<any[], void>({
                query: () => ({
                    url: "/healing/services",
                    method: "GET",
                }),
            }),
            getHealers: builder.query<any[], { service_id?: number; search?: string }>({
                query: ({ service_id, search }) => ({
                    url: "/healing/healers",
                    method: "GET",
                    params: { service_id, search },
                }),
                providesTags: ["Healer"],
            }),
            bookHealingSession: builder.mutation<any, { 
                healer_id: number; 
                service_id?: number; 
                service_slot_id: number;
                full_name: string;
                phone_number: string;
                special_wish?: string;
                status?: string;
            }>({
                query: (data) => ({
                    url: "/healing/book",
                    method: "POST",
                    data: data,
                }),
                invalidatesTags: ["Wellbeing"],
            }),
            getMyHealingBookings: builder.query<any[], void>({
                query: () => ({
                    url: "/my-healing-bookings",
                    method: "GET",
                }),
                providesTags: ["Wellbeing"],
            }),
        }),
    });

export const { 
    useGetHealingServicesQuery,
    useGetHealersQuery, 
    useBookHealingSessionMutation,
    useGetMyHealingBookingsQuery,
} = wellBeingApi;
