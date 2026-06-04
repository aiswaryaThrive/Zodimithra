import { baseApi } from "@/config/base-api";

export const vastuApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Vastu", "VastuCategory"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getVastuCategories: builder.query<any[], void>({
                query: () => ({
                    url: "/vastu-categories",
                    method: "GET",
                }),
                providesTags: ["VastuCategory"],
            }),
            getVastus: builder.query<any, { category?: string; search?: string }>({
                query: ({ category, search }) => ({
                    url: "/vastus",
                    method: "GET",
                    params: { category, search },
                }),
                providesTags: ["Vastu"],
            }),
            getVastuDetails: builder.query<any, number>({
                query: (id) => ({
                    url: `/vastus/${id}`,
                    method: "GET",
                }),
                providesTags: (_result, _error, id) => [{ type: "Vastu", id }],
            }),
            bookVastu: builder.mutation<any, { id: number; data: any }>({
                query: ({ id, data }) => ({
                    url: `/vastus/${id}/book`,
                    method: "POST",
                    data: data,
                }),
            }),
            getVastuRules: builder.query<any[], string | undefined>({
                query: (search) => ({
                    url: "/vastu-rules",
                    method: "GET",
                    params: search ? { search } : undefined,
                }),
                providesTags: ["Vastu"],
            }),
        }),
    });

export const { 
    useGetVastuCategoriesQuery, 
    useGetVastusQuery, 
    useGetVastuDetailsQuery, 
    useBookVastuMutation,
    useGetVastuRulesQuery,
} = vastuApi;
