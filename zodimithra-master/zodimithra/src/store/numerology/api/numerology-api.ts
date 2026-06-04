import { baseApi } from "@/config/base-api";

export const numerologyApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Numerology"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getNumerologies: builder.query<any, { search?: string; popular?: boolean }>({
                query: ({ search, popular }) => ({
                    url: "/numerology-services",
                    method: "GET",
                    params: { search, popular: popular ? 1 : undefined },
                }),
                providesTags: ["Numerology"],
            }),
            bookNumerology: builder.mutation<any, { id: number; data: any }>({
                query: ({ id, data }) => ({
                    url: `/numerology-services/${id}/book`,
                    method: "POST",
                    data: data,
                }),
            }),
        }),
    });

export const {
    useGetNumerologiesQuery,
    useBookNumerologyMutation,
} = numerologyApi;
