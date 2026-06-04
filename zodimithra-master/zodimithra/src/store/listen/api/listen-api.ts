import { baseApi } from "@/config/base-api";
import type { ListenCategoryResponse, ListenItemsResponse } from "@/types/listen/listen-types";

export const listenApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Listen"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getListenCategories: builder.query<ListenCategoryResponse, void>({
                query: () => ({
                    url: "/listen-categories",
                    method: "GET",
                }),
                providesTags: ["Listen"],
            }),
            getListenItems: builder.query<{ success: boolean; category: any; data: any[] }, string>({
                query: (categorySlug) => ({
                    url: `/listen-items/${categorySlug}`,
                    method: "GET",
                }),
                providesTags: ["Listen"],
            }),
            incrementPlayCount: builder.mutation<{ success: boolean; play_count: number }, string>({
                query: (id) => ({
                    url: `/listen-items/${id}/play`,
                    method: "POST",
                }),
                invalidatesTags: ["Listen"],
            }),
        }),
    });

export const { useGetListenCategoriesQuery, useGetListenItemsQuery, useIncrementPlayCountMutation } = listenApi;
