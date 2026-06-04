
import { baseApi } from "@/config/base-api";
import type { Message, StartChatResponse } from "@/types/chat/chat";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    startChat: builder.mutation<StartChatResponse, number>({
      query: (astrologerId) => ({
        url: `/chat/start-paid/${astrologerId}`,
        method: "POST",
      }),
    }),


    updateChatSession: builder.mutation<void, string>({
      query: (sessionId) => ({
        url: `/chat/session/${sessionId}/update`,
        method: "POST",
      }),
    }),


    endChatSession: builder.mutation<void, string>({
      query: (sessionId) => ({
        url: `/chat/session/${sessionId}/end`,
        method: "POST",
      }),
      invalidatesTags: ["Messages"], // Invalidate to refresh active conversations
    }),


    getMessages: builder.query<Message[], number>({
      query: (conversationId) => ({
        url: `/chat/${conversationId}/messages`,
        method: "GET",
      }),
      providesTags: (result, error, conversationId) => [
        { type: "Messages", id: conversationId },
      ],
    }),


    getChatSession: builder.query<any, string>({
      query: (conversationId) => ({
        url: `/chat/session/${conversationId}`,
        method: "GET",
      }),
    }),

    sendMessage: builder.mutation<void, { conversationId: number; message: string }>({
      query: ({ conversationId, message }) => ({
        url: `/chat/${conversationId}/send`,
        method: "POST",
        data: { message },
      }),
      invalidatesTags: (result, error, { conversationId }) => [
        { type: "Messages", id: conversationId },
      ],
    }),

    getChatRequestStatus: builder.query({
      query: (requestId) => ({
        url: `/chat-request-status/${requestId}`,
        method: "GET",
      }),
    }),

    // Get all active conversations for the current user
    getActiveConversations: builder.query<any, void>({
      query: () => ({
        url: `/chat/active-conversations`,
        method: "GET",
      }),
      providesTags: ["Messages"],
    }),

  }),
  overrideExisting: false,
});

export const {
  useStartChatMutation,
  useUpdateChatSessionMutation,
  useEndChatSessionMutation,
  useGetChatSessionQuery,
  useGetMessagesQuery,
  useSendMessageMutation,
  useGetChatRequestStatusQuery,
  useGetActiveConversationsQuery,
} = chatApi;
