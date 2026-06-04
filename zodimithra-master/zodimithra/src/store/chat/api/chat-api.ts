import { baseApi } from '@/config/base-api';
import type { 
    ConversationListItem, 
    Message, 
    ConversationsResponse, 
    SendChatRequestPayload, 
    SendChatRequestResponse 
} from '@/types/chat/chat';

export const chatApi = baseApi
    .enhanceEndpoints({ addTagTypes: ['ChatList', 'Messages'] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getConversations: builder.query<ConversationListItem[], void>({
                query: () => ({ url: '/chat/conversations', method: 'GET' }),
                transformResponse: (res: ConversationsResponse) => res.data,
                providesTags: ['ChatList'],
            }),

            getMessages: builder.query<Message[], number>({
                query: (conversationId) => ({
                    url: `/chat/${conversationId}/messages`,
                    method: 'GET',
                }),
                providesTags: (result, error, conversationId) => [
                    { type: 'Messages', id: conversationId },
                ],
            }),

            sendMessage: builder.mutation<Message, { conversationId: number; message: string }>({
                query: ({ conversationId, message }) => ({
                    url: `/chat/${conversationId}/send`,
                    method: 'POST',
                    data: { message },
                }),
                // Optimistically append to cache for instant feel
                async onQueryStarted({ conversationId }, { dispatch, queryFulfilled }) {
                    try {
                        const { data: newMsg } = await queryFulfilled;
                        dispatch(
                            chatApi.util.updateQueryData('getMessages', conversationId, (draft) => {
                                draft.push(newMsg);
                            })
                        );
                    } catch {}
                },
            }),

            sendChatRequest: builder.mutation<SendChatRequestResponse, SendChatRequestPayload>({
                query: (body) => ({
                    url: '/chat/request',
                    method: 'POST',
                    data: body,
                }),
            }),

            markMessagesRead: builder.mutation<void, number>({
                query: (conversationId) => ({
                    url: `/chat/${conversationId}/read`,
                    method: 'POST',
                }),
                invalidatesTags: ['ChatList'],
            }),
        }),
    });

export const {
    useGetConversationsQuery,
    useGetMessagesQuery,
    useSendMessageMutation,
    useSendChatRequestMutation,
    useMarkMessagesReadMutation,
} = chatApi;
