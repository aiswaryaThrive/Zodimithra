import { useEffect, useRef, useState } from "react";
import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import {
  useGetChatSessionQuery,
  useGetMessagesQuery,
  useSendMessageMutation,
  useUpdateChatSessionMutation,
} from "@/store/chat/api/chatApi";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";

const ChatRoom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const conversationId = Number(id);

  const navigate = useNavigate();

  const [endReason, setEndReason] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isEnded, setIsEnded] = useState(false);
  const loggedInUserId = useSelector((state) => state.auth.user.id);


  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: sessionData } = useGetChatSessionQuery(conversationId, {
    refetchOnMountOrArgChange: true,
  });

  const { data: messagesData } = useGetMessagesQuery(conversationId, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 2000, // Poll for new messages every 2 seconds
  });

  const [sendMessage] = useSendMessageMutation();
  const [updateChatSession] = useUpdateChatSessionMutation();

  const chatSessionId = sessionData?.chat_session?.id;

  useEffect(() => {
    if (sessionData?.remaining_seconds !== undefined) {
      setTimeLeft(sessionData.remaining_seconds);
    }
  }, [sessionData]);

  useEffect(() => {
    if (!chatSessionId) return;

    const interval = setInterval(async () => {
      try {
        const res = await updateChatSession(chatSessionId).unwrap();

        // Update displayed timer
        if (res?.remaining_seconds !== undefined) {
          setTimeLeft(res.remaining_seconds);
        }

        // Chat session ended?
        if (res?.status === "ended") {
          setEndReason(res?.alert || "Your chat has ended.");
          setIsEnded(true);
          clearInterval(interval);
        }

        // Wallet issue
        if (res?.alert?.includes("Insufficient balance")) {
          setEndReason("Insufficient wallet balance. Please recharge.");
          setIsEnded(true);
          clearInterval(interval);
        }
      } catch (err) {
        console.error("Error updating session:", err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [chatSessionId, updateChatSession]);

  /** ⬇️ Auto-scroll on new messages */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesData]);

  const handleSend = async (msg: string) => {
    if (!conversationId) return;
    await sendMessage({ conversationId, message: msg });
  };

  if (!sessionData) return <div className="text-white">Loading chat...</div>;

  return (
    <div className="relative flex flex-col h-screen text-white">
      <ChatHeader
        name={sessionData?.astrologer_name}
        status={sessionData?.status}
        timeLeft={timeLeft}
      />

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        {messagesData?.map((msg) => {
          const isSender = msg.sender_id === loggedInUserId;

          return (
            <ChatMessage
              key={msg.id}
              message={msg.message}
              time={new Date(msg.created_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
              isSender={isSender}
              sender={msg.sender} // optional for avatar etc.
            />
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* INPUT */}
      {!isEnded && <ChatInput onSend={handleSend} />}

      {/* END SESSION MODAL */}
      <AnimatePresence>
        {isEnded && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-black/20 rounded-2xl p-6 w-[85%] max-w-sm text-center shadow-lg border border-gray-700"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h2 className="text-lg font-semibold mb-2">Chat Ended</h2>
              <p className="text-sm text-gray-300 mb-6">
                {endReason || "Your chat session has ended."}
              </p>

              <div className="flex justify-center gap-4">
                <div
                  onClick={() => navigate("/wallet")}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-red-300 font-medium hover:opacity-90"
                >
                  Recharge
                </div>

                <div
                  onClick={() => navigate("/")}
                  className="px-5 py-2 rounded-full border border-gray-400 text-gray-200 hover:bg-gray-700"
                >
                  Exit
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatRoom;
