import { baseApi } from "@/config/base-api";
import type { MantraCategory, MantrasPagedResponse } from "@/types/well-being/mantra-types";

export interface MantraQueryParams {
    category_ids?: number[];
    search?: string;
}

export const mantraApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Mantra", "MantraCategory"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getMantras: builder.query<MantrasPagedResponse, MantraQueryParams | void>({
                query: (params) => {
                    const urlParams: Record<string, string | number[]> = {};

                    if (params?.search) {
                        urlParams.search = params.search;
                    }

                    if (params?.category_ids?.length) {
                        urlParams['category_ids[]'] = params.category_ids;
                    }

                    return { url: "/mantras", method: "GET", params: urlParams };
                },
                providesTags: ["Mantra"],
            }),
            getMantraCategories: builder.query<MantraCategory[], void>({
                query: () => ({ url: "/mantra-categories", method: "GET" }),
                providesTags: ["MantraCategory"],
            }),
        }),
    });

export const { useGetMantrasQuery, useGetMantraCategoriesQuery } = mantraApi;
