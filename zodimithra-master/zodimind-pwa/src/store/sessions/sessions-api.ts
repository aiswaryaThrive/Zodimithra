// src/store/apis/sessionsApi.ts
import { baseApi } from "@/config/base-api";

export const sessionsApi = baseApi
  .enhanceEndpoints({
    addTagTypes: ["LiveSessions"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getZoomSignature: builder.mutation<
        { signature: string; sdkKey: string },
        { meetingNumber: number; role: number }
      >({
        query: (data) => ({
          url: "/zoom/signature",
          method: "POST",
          data,
        }),
      }),

      getAllLiveSessions: builder.query({
        query: () => ({
          url: "/live-sessions",
          method: "GET"
        }),
        providesTags: ["LiveSessions"],
      }),

      getLiveSessionById: builder.query({
        query: (id: string | number) => ({
          url: `/live-session/${id}`,
          method: "GET",
        }),
        providesTags: ["LiveSessions"],
      }),

      updateLiveSession: builder.mutation({
        query: ({ id, ...data }) => ({
          url: `/live-session/${id}`,
          method: "PUT",
          data,
        }),
        invalidatesTags: ["LiveSessions"],
      }),

      rateSession: builder.mutation<
        { success: boolean; message: string },
        { sessionId: string | number; rating: number }
      >({
        query: ({ sessionId, rating }) => ({
          url: `/live-session/${sessionId}/rate`,
          method: "POST",
          data: { rating },
        }),
        invalidatesTags: ["LiveSessions"],
      }),
    }),
    overrideExisting: false,
  });

export const {
  useGetZoomSignatureMutation,
  useGetAllLiveSessionsQuery,
  useGetLiveSessionByIdQuery,
  useUpdateLiveSessionMutation,
  useRateSessionMutation,
} = sessionsApi;
