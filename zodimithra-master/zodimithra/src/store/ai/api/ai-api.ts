
import { baseApi } from "@/config/base-api";
import type { AiInsightResponse } from "@/types/Ai/ai-types";
import type { Conversation } from "@/types/chat/chat";

export interface ZodiacSign {
  sign: string;
  description: string;
}

export const aiApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getZodiacSigns: builder.query<ZodiacSign, { dob: string }>({
      query: ({ dob }) => ({
        url: `/zodiac?dob=${dob}`,
        method: "GET",
      }),
      providesTags: ["ZodiacSigns"],
    }),
    getAiInsight: builder.query<AiInsightResponse, void>({
      query: () => ({ url: "/ai-insight", method: "GET" }),
      providesTags: ["AIInsights"],
    }),


    startAiConversation: builder.mutation<Conversation, void>({
      query: () => ({
        url: "/ai/chat/start",
        method: "POST",
      }),
    }),

    getAiMessages: builder.query({
      query: (conversationId) => ({
        url: `/ai/chat/${conversationId}/messages`,
        method: "GET",
      }),
    }),

    // sendAiMessages: builder.mutation({
    //       query: ({ conversationId, message }) => ({
    //         url: `/ai/chat/${conversationId}/send`,
    //         method: "POST",
    //         data: { message },
    //       }),
    //   }),


    sendAiMessage: builder.mutation<void, { conversationId: number; message: string }>({
      query: ({ conversationId, message }) => ({
        url: `/ai/chat/${conversationId}/send`,
        method: "POST",
        data: { message },
      }),
      // @ts-ignore
      invalidatesTags: ({ conversationId }) => [
        { type: "Messages", id: conversationId },
      ],
    }),


  }),
  overrideExisting: false,
});



export const { useGetZodiacSignsQuery, useGetAiInsightQuery,
  useStartAiConversationMutation,
  useGetAiMessagesQuery,
  useSendAiMessageMutation, } = aiApi;
