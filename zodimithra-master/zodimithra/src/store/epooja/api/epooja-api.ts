import { baseApi } from "@/config/base-api";

export const epoojaApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Pooja", "PoojaCategory"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getPoojaCategories: builder.query<any[], void>({
                query: () => ({
                    url: "/pooja-categories",
                    method: "GET",
                }),
                providesTags: ["PoojaCategory"],
            }),
            getPoojas: builder.query<any, { category?: string; search?: string }>({
                query: ({ category, search }) => ({
                    url: "/poojas",
                    method: "GET",
                    params: { category, search },
                }),
                providesTags: ["Pooja"],
            }),
            getPoojaDetails: builder.query<any, number>({
                query: (id) => ({
                    url: `/poojas/${id}`,
                    method: "GET",
                }),
                providesTags: (_result, _error, id) => [{ type: "Pooja", id }],
            }),
            bookPooja: builder.mutation<any, { id: number; data: any }>({
                query: ({ id, data }) => ({
                    url: `/poojas/${id}/book`,
                    method: "POST",
                    data: data,
                }),
            }),
            getWalletBalance: builder.query<any, void>({
                query: () => ({
                    url: "/get-wallet-balance",
                    method: "GET",
                }),
            }),
        }),
    });

export const { 
    useGetPoojaCategoriesQuery, 
    useGetPoojasQuery, 
    useGetPoojaDetailsQuery, 
    useBookPoojaMutation,
    useGetWalletBalanceQuery 
} = epoojaApi;
