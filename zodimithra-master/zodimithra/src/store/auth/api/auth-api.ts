import { baseApi } from "@/config/base-api";
import type {
  Astrologer,
  AstrologerRegistrationResponse,
  SendOtpRequestBody,
  SendOtpResponse,
  VerifyOtpRequestBody,
  VerifyOtpResponse,
} from "@/types/auth/auth-types";
import type { Customer } from "@/types/home/customer";

export const authApi = baseApi
  .enhanceEndpoints({
    addTagTypes: ["auth"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      registerUser: builder.mutation<AstrologerRegistrationResponse, FormData>({
        query: (data) => ({
          url: "/complete-registration",
          method: "POST",
          data,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      }),

      sendOtp: builder.mutation<SendOtpResponse, SendOtpRequestBody>({
        query: (data) => {
          return {
            url: "/send-otp",
            method: "POST",
            data,
          };
        },
      }),

      verifyOtp: builder.mutation<VerifyOtpResponse, VerifyOtpRequestBody>({
        query: (data) => ({
          url: "/verify-otp",
          method: "POST",
          data,
        }),
      }),

      updateProfile: builder.mutation({
        query: (data) => ({
          url: "/profile/update",
          method: "POST",
          data,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      }),

      getUserDetails: builder.query({
        query: () => ({
          url: "/get-user-details",
          method: "GET",
        }),
        providesTags: [{ type: "auth" }]
      }),

      getUser: builder.query<Customer | Astrologer, number>({
        query: (id) => ({
          url: `/user/${id}`,
          method: "GET"
        }),
      }),

      logout: builder.mutation<void, void>({
        query: () => ({
          url: "/logout",
          method: "POST",
        }),
      }),

      deleteAccount: builder.mutation<void, void>({
        query: () => ({
          url: "/delete-account",
          method: "DELETE",
        }),
      }),

    }),
  });

export const {
  useRegisterUserMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useUpdateProfileMutation,
  useGetUserDetailsQuery,
  useGetUserQuery,
  useLogoutMutation,
  useDeleteAccountMutation
} = authApi;
