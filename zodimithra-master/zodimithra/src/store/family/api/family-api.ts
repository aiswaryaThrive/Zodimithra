import { baseApi } from "@/config/base-api";

export const familyApi = baseApi
    .enhanceEndpoints({
        addTagTypes: ["FamilyMembers"],
    })
    .injectEndpoints({
        endpoints: (builder) => ({
            getFamilyMembers: builder.query<any, void>({
                query: () => ({
                    url: "/family-members",
                    method: "GET",
                }),
                providesTags: ["FamilyMembers"],
            }),
            addFamilyMember: builder.mutation<any, any>({
                query: (data) => ({
                    url: "/family-members",
                    method: "POST",
                    data: data,
                }),
                invalidatesTags: ["FamilyMembers"],
            }),
        }),
        overrideExisting: true,
    });

export const { useGetFamilyMembersQuery, useAddFamilyMemberMutation } = familyApi;
