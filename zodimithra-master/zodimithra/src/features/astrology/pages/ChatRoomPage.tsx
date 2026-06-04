import { useEffect } from 'react';
import ChatRoomHeader from '../components/chat/ChatRoomHeader';
import ChatMessageList from '../components/chat/ChatMessageList';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetConversationsQuery } from '@/store/chat/api/chat-api';
import { useNativeApp } from '@/context/NativeAppContext';

export default function ChatRoomPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { id } = useParams();
    const navigate = useNavigate();
    const conversationId = Number(id);
    const { data: conversations } = useGetConversationsQuery();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    // Find the specific conversation to get header details
    const chatDetails = conversations?.find(c => c.id === conversationId);

    if (showPayments === false) return null;
    if (!conversationId) return null;

    return (
        <div className="flex flex-col bg-[#F5ECE4] h-[100dvh] overflow-hidden" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
            <ChatRoomHeader
                name={chatDetails?.other_user.name ?? ""}
                subtitle="Astrology Consultation"
                isOnline={false} // Status can be added later via presence
            />
            <main className="flex-1 overflow-hidden">
                <ChatMessageList conversationId={conversationId} />
            </main>
        </div>
    );
}
