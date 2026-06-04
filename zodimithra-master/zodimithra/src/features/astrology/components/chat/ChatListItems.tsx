import { useNavigate } from 'react-router-dom';
import { useGetConversationsQuery } from '@/store/chat/api/chat-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import fallback from '@/assets/shared/fallback.png';
import { useTranslation } from 'react-i18next';

export default function ChatListItems() {
    const navigate = useNavigate();
    const { data: conversations, isLoading } = useGetConversationsQuery();
    const { t } = useTranslation();

    if (isLoading) {
        return (
            <div className="flex flex-col py-10">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (!conversations || conversations.length === 0) {
        return (
            <div className="flex flex-col px-7 py-20 items-center justify-center text-center">
                <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">💬</span>
                </div>
                <p className="text-text-primary font-bold text-lg">{t('astrology.chatList.emptyTitle')}</p>
                <p className="text-text-secondary text-sm mt-1 max-w-[200px]">{t('astrology.chatList.emptyDescription')}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col px-7 mb-8">
            {conversations.map((chat, idx) => (
                <div
                    key={chat.id}
                    className={`flex items-center gap-4 cursor-pointer py-4 ${idx !== conversations.length - 1 ? '' : ''}`}
                    onClick={() => navigate(`/astrology/chat/${chat.id}`)}
                >
                    <div className="relative flex-shrink-0">
                        <div className="w-[70px] h-[70px] bg-[#d1d5db] rounded-[24px] flex items-center justify-center text-white/50 text-[10px] shadow-sm overflow-hidden">
                            {chat.other_user.image_url ? (
                                <img src={chat.other_user.image_url} alt={chat.other_user.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                            ) : (
                                <span className="text-2xl opacity-40">{chat.other_user.name.charAt(0)}</span>
                            )}
                        </div>
                        {/* Status could be tied to presence channels later */}
                    </div>

                    <div className="flex-1 min-w-0 pr-1">
                        <div className="flex justify-between items-baseline mb-1">
                            <p className="text-[17px] font-bold text-text-primary truncate font-body">{chat.other_user.name}</p>
                            {chat.last_message && (
                                <span className="text-xs text-text-primary flex-shrink-0 ml-2 font-light">{chat.last_message.time}</span>
                            )}
                        </div>
                        <div className="flex justify-between items-start">
                            <p className={`text-[14px] truncate pr-3 font-light ${chat.unread_count > 0 ? 'text-accent-primary font-medium' : 'text-text-secondary'}`}>
                                {chat.last_message?.text || t('astrology.chatList.noMessagesYet')}
                            </p>
                            {chat.unread_count > 0 && (
                                <div className="w-[20px] h-[20px] bg-[#D3A278] rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                                    {chat.unread_count}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
