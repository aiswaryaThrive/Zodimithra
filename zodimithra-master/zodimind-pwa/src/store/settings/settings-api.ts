import { baseApi } from "@/config/base-api";

export const settingsApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Settings"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getAdminSettings: builder.query({
                query: () => ({
                    url: "/admin/settings",
                    method: "GET"
                }),
                providesTags: ["Settings"],
            }),
        }),
    });

export const { useGetAdminSettingsQuery } = settingsApi;