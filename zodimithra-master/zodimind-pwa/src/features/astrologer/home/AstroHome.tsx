import type { AstrologerState, Session } from "@/types/home/astrologer";
import React, { useState, useEffect } from "react";
import SessionsList from "../components/session-list";
import ChatList from "../components/chat-list";
import AstroHeader from "../components/Astro-Header";
import AstroSearchBar from "../components/Search";
import AvailabilityToggle from "../components/availability-toggle";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  useUpdateStatusMutation,
  useGetSessionQuery,
} from "@/store/astrologers/astrologers-api";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { updateAvailabilityStatus } from "@/store/auth/slice/auth-slice";
import {
  useGetChatRequestsQuery,
  useHandleChatRequestMutation,
} from "@/store/chat/api/astrologersApi";
import type { Chat } from "@/types/home/astrologer";
import type { ChatRequest } from "@/types/chat/chat";

interface ApiSessionResponse {
  id: number;
  title: string;
  thumbnail: string | null;
  description: string;
  type: string;
  price: string;
  scheduled_at: string;
  duration: number;
  created_by: number;
  zoom_meeting_id: string | null;
  zoom_join_url: string | null;
  zoom_start_url: string | null;
  room_name: string;
  password: string;
  is_paid: number;
  created_at: string;
  updated_at: string;
}

// Add this helper function to transform ChatRequest to Chat
const transformChatRequestData = (chatRequest: ChatRequest): Chat => {
  // Extract customer name
  const clientName = chatRequest?.customer?.name;

  // Generate initials from customer name
  const clientInitials = clientName
    ?.split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Format timestamp (created_at)
  const createdAt = new Date(chatRequest.created_at);
  const now = new Date();
  const diffInMinutes = Math.floor(
    (now.getTime() - createdAt.getTime()) / 60000
  );

  let timestamp: string;
  if (diffInMinutes < 1) {
    timestamp = "Just now";
  } else if (diffInMinutes < 60) {
    timestamp = `${diffInMinutes} min ago`;
  } else if (diffInMinutes < 1440) {
    const hours = Math.floor(diffInMinutes / 60);
    timestamp = `${hours} hour${hours > 1 ? "s" : ""} ago`;
  } else {
    const days = Math.floor(diffInMinutes / 1440);
    timestamp = `${days} day${days > 1 ? "s" : ""} ago`;
  }

  return {
    id: chatRequest.id.toString(),
    clientName,
    clientInitials,
    lastMessage: "New chat request",
    timestamp,
    isRequest: true,
    status: chatRequest.status as "accepted" | "declined" | "pending",
  };
};

const AstrologerHomePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const isAvailable = user?.availability_status;

  const {
    data: sessionsData,
    isLoading: sessionsLoading,
    error: sessionsError,
  } = useGetSessionQuery({});
  const { data: chatRequestsData } = useGetChatRequestsQuery(undefined, {
    pollingInterval: 5000,
  });
  const [handleChatRequestMutation] = useHandleChatRequestMutation();

  const [astrologerState, setAstrologerState] = useState<
    Omit<AstrologerState, "sessions"> & { sessions: Session[] }
  >({
    isAvailable: isAvailable === "online" ? true : false,
    sessions: [],
    chats: [], 
  });

  const transformSessionData = (session: ApiSessionResponse): Session => {
    const scheduledDate = new Date(session.scheduled_at);
    const formattedDate = scheduledDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    const startTime = scheduledDate.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const endTime = new Date(scheduledDate);
    endTime.setHours(endTime.getHours() + session.duration);
    const formattedEndTime = endTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const clientName = session.title;
    const clientInitials = clientName
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);

    return {
      id: session.id.toString(),
      clientName,
      clientInitials,
      type: session.type,
      duration: `${session.duration * 60} mins`,
      date: formattedDate,
      time: `${startTime} - ${formattedEndTime}`,
    };
  };

  useEffect(() => {
    if (sessionsData) {
      let apiSessions: ApiSessionResponse[] = [];

      if (Array.isArray(sessionsData)) {
        apiSessions = sessionsData;
      } else if (sessionsData.data && Array.isArray(sessionsData.data)) {
        apiSessions = sessionsData.data;
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcomingSessions = apiSessions
        .filter((session) => {
          const sessionDate = new Date(session.scheduled_at);
          sessionDate.setHours(0, 0, 0, 0);
          return sessionDate >= today;
        })
        .map(transformSessionData);

      setAstrologerState((prev) => ({
        ...prev,
        sessions: upcomingSessions,
      }));
    }
  }, [sessionsData]);

  useEffect(() => {
    if (chatRequestsData) {
      const pendingChats =
        chatRequestsData.requests?.filter(
          (chatRequest) => chatRequest.status === "pending"
        ) ?? [];

      const transformedChats = pendingChats.map(transformChatRequestData);
      setAstrologerState((prev) => ({
        ...prev,
        chats: transformedChats,
      }));
    }
  }, [chatRequestsData]);

  const [updateStatus] = useUpdateStatusMutation();

  const handleAvailabilityToggle = async (isAvailable: boolean) => {
    setAstrologerState((prev) => ({
      ...prev,
      isAvailable,
    }));

    if (user?.id) {
      try {
        await updateStatus({
          id: user.id,
          availability_status: isAvailable ? "online" : "offline",
        }).unwrap();
        dispatch(updateAvailabilityStatus(isAvailable ? "online" : "offline"));
      } catch (error) {
        console.error("Failed to update status:", error);
        setAstrologerState((prev) => ({
          ...prev,
          isAvailable: !isAvailable,
        }));
      }
    }
  };

const handleChatRequest = async (
  chatId: number,
  action: "accept" | "decline"
) => {
  try {
    const res = await handleChatRequestMutation({
      request_id: chatId,
      action: action === "accept" ? "accept" : "reject",
    }).unwrap();

    navigate(`/chat/${res?.conversation.id}`);

      setAstrologerState((prev) => ({
        ...prev,
        chats: prev.chats.map((chat) =>
          chat.id === chatId.toString()
            ? {
                ...chat,
                isRequest: false,
                status: action === "accept" ? "accepted" : "declined",
              }
            : chat
        ),
      }));
  } catch (error) {
    console.error("Failed to handle chat request:", error);
    alert("Failed to process chat request. Please try again.");
  }
};


  return (
    <div className="h-screen overflow-y-scroll pb-32">
      <AstroHeader />
      <AstroSearchBar />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6 mt-8">
          <AvailabilityToggle
            isAvailable={astrologerState.isAvailable}
            onToggle={handleAvailabilityToggle}
          />

          <div
            className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100"
            onClick={() => navigate("/contents")}
          >
            <h3 className="text-lg font-semibold text-gray-900">
              Content Overview
            </h3>
            <ChevronRight />
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-white/40 rounded-lg shadow-sm">
              <p className="text-gray-600">Total Contents</p>
              <p className="text-xl font-bold text-gray-900">
                {(user?.contents_published ?? 0) +
                  (user?.contents_drafted ?? 0)}
              </p>
            </div>

            <div className="p-3 bg-white/40 rounded-lg shadow-sm">
              <p className="text-gray-600">Published</p>
              <p className="text-xl font-bold text-green-600">
                {user?.contents_published ?? 0}
              </p>
            </div>

            <div className="p-3 bg-white/40 rounded-lg shadow-sm">
              <p className="text-gray-600">Drafts</p>
              <p className="text-xl font-bold text-orange-500">
                {user?.contents_drafted ?? 0}
              </p>
            </div>
          </div>

          {/* Show loading or error states */}
          {sessionsLoading ? (
            <div className="mt-6">
              <h2 className="text-gray-900 text-[20px] font-albert font-semibold mb-4">
                Upcoming Sessions
              </h2>
              <div className="text-center py-8 bg-white/20 rounded-xl shadow-sm">
                <p className="text-gray-500">Loading sessions...</p>
              </div>
            </div>
          ) : sessionsError ? (
            <div className="mt-6">
              <h2 className="text-gray-900 text-[20px] font-albert font-semibold mb-4">
                Upcoming Sessions
              </h2>
              <div className="text-center py-8 bg-white/20 rounded-xl shadow-sm">
                <p className="text-red-500">Error loading sessions</p>
              </div>
            </div>
          ) : (
            <div onClick={() => navigate("/manage-wellness")}>
              <SessionsList sessions={astrologerState.sessions} />
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <ChatList
            chats={chatRequestsData}
            onChatRequest={handleChatRequest}
          />
        </div>
      </div>
      {/* </div> */}
    </div>
  );
};

export default AstrologerHomePage;
