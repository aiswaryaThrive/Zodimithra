import { MessageCircle, User, Clock } from 'lucide-react';

export interface Chat {
  id: string;
  customerName: string;
  customerAvatar: string;
  lastMessage: string;
  time: string;
  chatType: '2-min chat' | 'paid chat' | 'free session';
  status: 'active' | 'ended' | 'missed' | 'accepted';
}

interface ChatCardProps {
  chat: Chat;
  onReply: () => void;
  onViewProfile: () => void;
}

export function ChatCard({ chat, onReply, onViewProfile }: ChatCardProps) {
  const statusColors = {
    active: 'bg-green-100 text-green-700',
    accepted: 'bg-blue-100 text-blue-700',
    ended: 'bg-gray-100 text-gray-600',
    expired: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white/20 border border-white/20 rounded-2xl p-4 shadow-md hover:shadow-lg transition-all mb-3">
      <div className="flex gap-3">
        <div className="relative">
          <img
            src={chat?.customer?.image_url || "user.png"}
            alt={chat?.customer?.name}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100"
          />
          <div className={`absolute bottom-11 -right-0 w-4 h-4 rounded-full border-2 border-white ${
            chat?.status == 'active' ? 'bg-green-500' : 'bg-gray-400'
          }`} />
        </div>

        

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h3 className="text-gray-900">{chat?.customer?.name}</h3>
            <div className="flex items-center gap-1 text-gray-500 text-xs">
              <Clock className="w-3 h-3" />
              <span>{chat?.remaining_seconds}s left</span>
            </div>
          </div>

          {/* <p className="text-gray-600 text-sm truncate mb-2">{chat.lastMessage}</p> */}

          <div className="flex flex-wrap gap-2 mb-3">
            {/* <span className={`px-2.5 py-1 rounded-full text-xs ${chatTypeColors[chat.chatType]}`}>
              {chat.chatType}
            </span> */}
            <span className={`px-2.5 py-1 rounded-full text-xs ${statusColors[chat?.status]}`}>
              {chat.status}
            </span>
          </div>

          <div className="flex gap-2">
            <div
              onClick={onReply}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/40 text-white rounded-xl hover:shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 text-green-900" />
              <span className="text-sm text-green-900">Reply</span>
            </div>
            <div
              onClick={onViewProfile}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all"
            >
              <User className="w-4 h-4" />
              <span className="text-sm">Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
