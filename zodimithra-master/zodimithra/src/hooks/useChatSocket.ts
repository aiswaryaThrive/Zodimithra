import { useCallback, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getEcho } from '@/config/echo';
import { chatApi } from '@/store/chat/api/chat-api';
import type { Message } from '@/types/chat/chat';
import type { AppDispatch } from '@/store/index';
import { store } from '@/store/index';

interface MessageSentPayload {
    id: number;
    conversation_id: number;
    sender_id: number;
    message: string;
    sender: { id: number; name: string };
    created_at: string;
}

export function useChatSocket(conversationId: number | null) {
    const dispatch = useDispatch<AppDispatch>();

    const handleIncomingMessage = useCallback(
        (payload: MessageSentPayload) => {
            if (!conversationId) return;

            const state = store.getState();
            const myId = state.auth?.user?.id;

            // Ignore if we sent this message (already added via sendMessage mutation)
            if (payload.sender_id === myId) return;

            const newMessage: Message = {
                id: payload.id,
                conversation_id: payload.conversation_id,
                sender_id: payload.sender_id,
                message: payload.message,
                created_at: payload.created_at,
                updated_at: payload.created_at,
                sender: payload.sender,
            };

            dispatch(
                chatApi.util.updateQueryData('getMessages', conversationId, (draft) => {
                    // Avoid duplicates
                    if (!draft.find((m) => m.id === newMessage.id)) {
                        draft.push(newMessage);
                    }
                })
            );

            // Also refresh the conversation list to update last message
            dispatch(chatApi.util.invalidateTags(['ChatList']));
        },
        [conversationId, dispatch]
    );

    useEffect(() => {
        console.log(`[ChatSocket] Hook effect trigger for conversationId: ${conversationId}`);
        if (!conversationId) {
            console.log('[ChatSocket] No conversationId, skipping subscription');
            return;
        }

        console.log(`[ChatSocket] Subscribing to chat.${conversationId}`);
        const echo = getEcho();
        console.log('[ChatSocket] Echo instance obtained:', !!echo);
        
        const channel = echo
            .private(`chat.${conversationId}`)
            .listen('.MessageSent', (payload: MessageSentPayload) => {
                console.log('[ChatSocket] Received MessageSent:', payload);
                handleIncomingMessage(payload);
            });

        return () => {
            console.log(`[ChatSocket] Leaving chat.${conversationId}`);
            channel.stopListening('.MessageSent');
            echo.leave(`chat.${conversationId}`);
        };
    }, [conversationId, handleIncomingMessage]);
}
