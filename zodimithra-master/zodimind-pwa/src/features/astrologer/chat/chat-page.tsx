import { useState } from "react";
import { Filter, Search } from "lucide-react";
import { ChatCard } from "./chat-card";
import { TabBar } from "../components/TabBar";
import { useGetChatRequestsQuery } from "@/store/chat/api/astrologersApi";
import { useNavigate } from "react-router-dom";
import { CustomerModal } from "../components/CustomerModal";
import { useGetUserQuery } from "@/store/auth/api/auth-api";

export function ChatPage() {
  const [activeTab, setActiveTab] = useState(0);
  // const [showFilter, setShowFilter] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  // Only ID is stored
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);

  const navigate = useNavigate();

  const { data: chatRequestsData } = useGetChatRequestsQuery(undefined, {
    pollingInterval: 5000,
  });

  const { data: customer } = useGetUserQuery(selectedCustomerId!, {
    skip: !selectedCustomerId,
  });

  const customerData = customer?.data;

  const ongoingChats = [
    ...(chatRequestsData?.recent_chats ?? []),
    ...(chatRequestsData?.recent_accepted_requests ?? []),
  ];

  const missedChats = [...(chatRequestsData?.requests ?? [])];

  const currentChats = activeTab === 0 ? ongoingChats : missedChats;


  const handleViewProfile = (chat: any) => {
    const id =
      chat.customer_user_id ??
      chat.customer_id ??
      chat.customer?.id ??
      null;

    setSelectedCustomerId(id);
  };

  return (
    <div className="h-screen overflow-y-auto">
      {/* Header */}
      <div className="text-white pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl">Chats</h2>
          {/* <div
            onClick={() => setShowFilter(!showFilter)}
            className="p-3 bg-white/20 rounded-xl hover:bg-white/30 transition-all cursor-pointer"
          >
            <Filter className="w-5 h-5" />
          </div> */}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
          <input
            type="text"
            placeholder="Search chats..."
            className="w-full pl-11 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      {/* Filter */}
      {/* {showFilter && (
        <div className="mt-4 p-4 bg-white/20 rounded-xl mb-3">
          <p className="text-gray-700 mb-2">Sort by:</p>
          <div className="flex gap-2">
            <div
              onClick={() => setSortOrder("newest")}
              className={`flex-1 px-4 py-2 rounded-lg transition-all text-center cursor-pointer ${
                sortOrder === "newest"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              Newest First
            </div>
            <div
              onClick={() => setSortOrder("oldest")}
              className={`flex-1 px-4 py-2 rounded-lg transition-all text-center cursor-pointer ${
                sortOrder === "oldest"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              Oldest First
            </div>
          </div>
        </div>
      )} */}

      {/* Tabs */}
      <TabBar
        tabs={["Ongoing Chats", "Missed Chats"]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Chat List */}
      <div className="py-4">
        {currentChats?.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No chats found</p>
          </div>
        ) : (
          currentChats?.map((chat: any) => (
            <ChatCard
              key={chat.id}
              chat={chat}
              onReply={() => {
                if (chat?.status === "active") {
                  navigate(`/chat/${chat?.conversation_id}`);
                } else {
                  alert("Session ended. Please wait for the next available slot.");
                }
              }}
              onViewProfile={() => handleViewProfile(chat)}
            />
          ))
        )}
      </div>

      {/* Customer Modal */}
      {selectedCustomerId && customerData && (
        <CustomerModal
          customer={customerData}
          isOpen={true}
          onClose={() => setSelectedCustomerId(null)}
        />
      )}
    </div>
  );
}
