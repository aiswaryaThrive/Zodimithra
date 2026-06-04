import type { ChatOverviewResponse } from "@/types/chat/chat";

interface ChatListProps {
  chats: ChatOverviewResponse | undefined;
  onChatRequest: (id: number, action: "accept" | "decline") => void | Promise<void>;
}


const ChatList: React.FC<ChatListProps> = ({ chats, onChatRequest }) => {



  const pickInitial = (name?: string) =>
    name?.trim()?.charAt(0)?.toUpperCase() ?? "U";


  const pendingRequests =
    chats?.requests
      ?.filter((r) => r.status === "pending")
      ?.map((r) => ({
        id: `req-${r.id}`,
        clientName: r.customer?.name,
        clientInitials: pickInitial(r.customer?.name),
        timestamp: r.updated_at ?? r.created_at,
        lastMessage: "New chat request",
        status: r.status,
        isRequest: true,
        raw: r,
      })) ?? [];


  const acceptedRequests =
    chats?.recent_accepted_requests?.map((r) => ({
      id: `acc-${r.id}`,
      clientName: r.customer?.name,
      clientInitials: pickInitial(r.customer?.name),
      timestamp: r.accepted_at ?? r.updated_at,
      lastMessage: "Accepted request",
      status: r.status,
      isRequest: true,
      raw: r,
    })) ?? [];

  // recent chats
  const recentChats =
    chats?.recent_chats?.map((c) => ({
      id: `chat-${c.id}`,
      clientName: c.customer?.name ?? `User ${c.customer_user_id}`,
      clientInitials: pickInitial(c.customer?.name),
      timestamp: c.started_at ?? c.updated_at,
      lastMessage: `Chat • ${c.duration} min`,
      status: c.status,
      isRequest: false,
      isActive: Boolean(c.is_active),
      raw: c,
    })) ?? [];



  let finalList = [...pendingRequests, ...acceptedRequests, ...recentChats];

  finalList = finalList.sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  finalList = finalList.slice(0, 10);


  return (
    <div className="bg-white/20 rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Recent Chats</h3>
      </div>

      <div className="space-y-3">
        {finalList.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">💬</div>
            <p className="text-gray-500">No recent chats</p>
          </div>
        ) : (
          finalList.map((chat) => {
            const isPending = chat.isRequest && chat.status === "pending";
            const isAccepted = chat.status === "accepted";
            const isExpired = chat.status === "expired";
            const isActive = chat.status === "active";

            const containerClass = `${
              isPending
                ? "bg-red-50 border-l-4 border-red-500"
                : "hover:bg-gray-50"
            } p-4 rounded-lg transition-colors bg-white/30 flex items-center justify-between`;

            return (
              <div key={chat.id} className={containerClass}>
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center font-semibold text-purple-700 flex-shrink-0">
                    {chat.clientInitials}
                  </div>

                  <div className="flex flex-col w-[100%]">
                    <div className="flex items-center justify-between flex-shrink-0">
                      <h4 className="font-semibold text-gray-900 truncate">
                        {chat.clientName}
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600 truncate ">
                      {chat.lastMessage}
                    </p>

                    <div className="mt-2">
                      {isPending ? (
                        <div className="flex space-x-2">
                          <div
                            onClick={() =>
                              onChatRequest(chat.raw?.id, "accept")
                            }
                            className="px-3 py-1.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Accept
                          </div>
                          <div
                            onClick={() =>
                              onChatRequest(chat.raw?.id, "decline")
                            }
                            className="px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Decline
                          </div>
                        </div>
                      ) : isAccepted ? (
                        <span className="text-green-600 text-sm font-medium ">
                          Accepted
                        </span>
                      ) : isActive ? (
                        <span className="text-blue-600 text-sm font-medium ">
                          Active
                        </span>
                      ) : isExpired ? (
                        <span className="text-gray-400 text-sm font-medium ">
                          Expired
                        </span>
                      ) : (
                        <span className="text-gray-500 text-xs">
                          {chat.status}
                        </span>
                      )}
                    </div>
                      <div className="text-[10px]  mr-8 text-gray-900 flex justify-end ">
                        {chat.timestamp
                          ? new Date(chat.timestamp).toLocaleString()
                          : ""}
                      </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChatList;
