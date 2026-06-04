import { useEffect, useRef, useState } from "react";
import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

import type { Message } from "@/types/chat/chat";
import { useGetAiMessagesQuery, useSendAiMessageMutation, useStartAiConversationMutation } from "@/store/ai/api/ai-api";

const AiChatRoom: React.FC = () => {
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [startAiConversation] = useStartAiConversationMutation();
  const [sendAiMessage] = useSendAiMessageMutation();


  useEffect(() => {
    const initChat = async () => {
      const res = await startAiConversation().unwrap();
      console.log("Started AI conversation:", res.id);

      setConversationId(res.id);
    };
    initChat();
  }, [startAiConversation]);


  const { data: messagesData, refetch } = useGetAiMessagesQuery(conversationId!, {
    skip: !conversationId,
    refetchOnMountOrArgChange: true,
  });



  useEffect(() => {
    if (messagesData?.messages) setMessages(messagesData.messages);
  }, [messagesData]);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  const handleSend = async (msg: string) => {
    console.log("Sending message to AI:", msg);

    if (!conversationId) return;

    // Optimistic update - add user message immediately
    const tempMessage: Message = {
      id: Date.now(), // Temporary ID
      conversation_id: conversationId,
      sender_id: 0, // User ID (not AI)
      message: msg,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      sender: {
        id: 0,
        name: "You",
      },
    };

    // Add message to UI immediately
    setMessages((prev) => [...prev, tempMessage]);

    try {
      // Send to API
      await sendAiMessage({ conversationId, message: msg });
      // Refetch to get AI response and update with real IDs
      refetch();
    } catch (error) {
      console.error("Error sending message:", error);
      // Remove optimistic message on error
      setMessages((prev) => prev.filter((m) => m.id !== tempMessage.id));
    }
  };

  return (
    <div className="relative flex flex-col h-screen text-white">
      <ChatHeader name="Zodimithra AI" status="online" isAIchat={true} />

      <div className="flex-1 overflow-y-auto px-3 py-2">
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg.message}
            time={new Date(msg.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
            isSender={msg.sender_id !== 23}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default AiChatRoom;
