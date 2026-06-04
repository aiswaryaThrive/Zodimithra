
import { baseApi } from "@/config/base-api";
import type { ChatOverviewResponse} from "@/types/chat/chat";
import type { Astrologer } from "@/types/home/astrologer";



export const astrologersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAstrologers: builder.query({
      query: () => ({ url: "/astrologers", method: "GET" }),
      providesTags: ["Astrologers"],
    }),
    getOnlineAstrologers: builder.query<Astrologer[], void>({
    query: () => ({ url: "/online/astrologers", method: "GET" }),
    providesTags: ["Astrologers"],
    }),
    getAstrologerById: builder.query({
      query: (id: string | number) => ({ url: `/astrologer/${id}`, method: "GET" }),
      providesTags: ["Astrologers"],
    }),
    bookConsultation: builder.mutation({
      query: (data) => ({ url: "/book/consultation", method: "POST", data }),
      invalidatesTags: ["Astrologers"],
    }),
    rateAstrologer: builder.mutation({
      query: (data) => ({ url: "/astrologer/rate", method: "POST", data }),
      invalidatesTags: ["Astrologers"],
    }),
    requestChat: builder.mutation({
      query: (data) => ({ url: "/request-chat", method: "POST", data }),
      invalidatesTags: ["Astrologers"],
    }),
    getChatRequests: builder.query<ChatOverviewResponse, void>({
      query: () => ({ url: "/get-chat-requests", method: "GET" }),
      providesTags: ["Astrologers"],
    }),
    handleChatRequest: builder.mutation({
      query: (data) => ({ url: "/handle-requests", method: "POST", data }),
      invalidatesTags: ["Astrologers"],
    }),
    
  }),
});

export const {
  useGetAstrologersQuery,
  useGetOnlineAstrologersQuery,
  useGetAstrologerByIdQuery,
  useBookConsultationMutation,
  useRateAstrologerMutation,
  useRequestChatMutation,
  useGetChatRequestsQuery,
  useHandleChatRequestMutation,
} = astrologersApi;