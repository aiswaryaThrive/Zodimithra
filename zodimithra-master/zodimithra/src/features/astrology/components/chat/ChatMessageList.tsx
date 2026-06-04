import { useState, useEffect, useRef } from 'react';
import { useGetMessagesQuery, useSendMessageMutation, useMarkMessagesReadMutation } from '@/store/chat/api/chat-api';
import { useChatSocket } from '@/hooks/useChatSocket';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { Send } from 'lucide-react';
import { GlobalLoader } from '@/components/common/GlobalLoader';

interface ChatMessageListProps {
    conversationId: number;
}

export default function ChatMessageList({ conversationId }: ChatMessageListProps) {
    const [messageText, setMessageText] = useState('');
    const { data: messages, isLoading } = useGetMessagesQuery(conversationId);
    const [sendMessage] = useSendMessageMutation();
    const [markAsRead] = useMarkMessagesReadMutation();
    const currentUser = useSelector((state: RootState) => state.auth.user);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Pre-fill from Muhurth Finder if available
    useEffect(() => {
        const prefill = sessionStorage.getItem('muhurth_prefill');
        if (prefill) {
            setMessageText(prefill);
            sessionStorage.removeItem('muhurth_prefill');
        }
    }, []);

    // Subscribe to real-time updates
    useChatSocket(conversationId);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // Mark as read on mount/update
    useEffect(() => {
        if (conversationId) {
            markAsRead(conversationId);
        }
    }, [conversationId, messages?.length, markAsRead]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!messageText.trim()) return;

        const text = messageText;
        setMessageText('');
        try {
            await sendMessage({ conversationId, message: text }).unwrap();
        } catch (err) {
            console.error('Failed to send message:', err);
            setMessageText(text); // Restore on failure
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full relative">
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-5 py-6 gap-6 flex flex-col pb-32 no-scrollbar"
            >
                {messages?.map((msg) => {
                    const isSender = msg.sender_id === currentUser?.id;
                    const time = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                        <div key={msg.id} className="flex flex-col">
                            <div className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`p-[18px] rounded-[16px] max-w-[85%] ${isSender
                                        ? 'bg-[#F9F4F0] text-[#5c4b3e] shadow-[0_2px_10px_rgba(187,138,105,0.06)] ml-auto'
                                        : 'bg-white text-text-primary shadow-[0_2px_10px_rgba(187,138,105,0.04)]'
                                        }`}
                                >
                                    <p className="text-[14px] leading-[1.6] font-body">{msg.message}</p>
                                </div>
                            </div>
                            <div className={`mt-[6px] ${isSender ? 'text-right' : 'text-left'}`}>
                                <span className="text-[11px] text-text-secondary font-light tracking-wide">{time}</span>
                            </div>
                        </div>
                    );
                })}
                {(!messages || messages.length === 0) && (
                    <div className="flex flex-col items-center justify-center py-10 opacity-40">
                        <p className="text-sm font-light italic">No messages yet. Say hi!</p>
                    </div>
                )}
            </div>

            {/* Input container pinned to bottom */}
            <div className="fixed bottom-15 left-0 right-0 bg-gradient-to-t from-[#F5ECE4] via-[#F5ECE4] to-transparent pt-8 pb-10 px-5 z-20">
                <form
                    onSubmit={handleSend}
                    className="bg-[#fcf9f7] border border-[#e8ded3] rounded-full flex items-center px-5 py-[12px] shadow-[0_4px_20px_rgba(187,138,105,0.08)]"
                >
                    <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent border-none outline-none text-[15px] font-medium text-text-primary placeholder-[#A29489]/60 px-2"
                    />
                    <button
                        type="submit"
                        disabled={!messageText.trim()}
                        className="w-10 h-10 bg-accent-primary rounded-full flex items-center justify-center text-white ml-2 disabled:opacity-30 disabled:bg-gray-400 transition-all active:scale-95 shadow-sm"
                    >
                        <Send size={18} fill="currentColor" />
                    </button>
                </form>
            </div>
        </div>
    );
}
