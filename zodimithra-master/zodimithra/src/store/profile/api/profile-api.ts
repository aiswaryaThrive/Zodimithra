import { baseApi } from "@/config/base-api";

export const profileApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["Profile"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getUserDetails: builder.query<any, void>({
                query: () => ({
                    url: "/get-user-details",
                    method: "GET",
                }),
                providesTags: ["Profile"],
            }),
            updateProfile: builder.mutation<any, FormData>({
                query: (data) => ({
                    url: "/profile/update",
                    method: "POST", // it's POST per api.php
                    data: data,
                }),
                invalidatesTags: ["Profile"],
            }),
        }),
        overrideExisting: true,
    });

export const { useGetUserDetailsQuery, useLazyGetUserDetailsQuery, useUpdateProfileMutation } = profileApi;
