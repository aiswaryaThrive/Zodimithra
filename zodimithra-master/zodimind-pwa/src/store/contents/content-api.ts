import { baseApi } from "@/config/base-api";
import type { DetailedContent } from "@/types/content/content-types";

export const contentApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Content"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getContent: builder.query({
                query: () => ({
                    url: "/contents",
                    method: "GET",
                }),
            }),
            
            getContentById: builder.query<DetailedContent, string>({
                query: (id) => ({
                    url: `/contents/${id}`,
                    method: "GET",
                }),
                providesTags: ['Content'],
            }),

            saveContents: builder.mutation({
                query: (id) => ({
                    url: `/content/${id}/save`,
                    method: "POST"
                }),
            }),

            getSavedContents: builder.query({
                query: () => ({
                    url: "/content/saved",
                    method: "GET",
                }),
            }),
        }),
    });

export const { useGetContentQuery, useGetContentByIdQuery, useSaveContentsMutation, useGetSavedContentsQuery } = contentApi;