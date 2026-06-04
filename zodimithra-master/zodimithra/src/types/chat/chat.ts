// ----------------------
// Conversation
// ----------------------
export interface Conversation {
  id: number;
  name: string;
  is_group: number;
  created_at: string;
  updated_at: string;
}

// ----------------------
// Basic Chat Session (from startChat API)
// ----------------------
export interface ChatSessionBasic {
  id: number;
  conversation_id: number;
  customer_user_id: number;
  astrologer_user_id: number;
  duration: number;
  purchased_minutes: number;
  remaining_seconds: number;
  price_per_minute: string;  
  total_amount: string;
  started_at: string;
  status: "active" | "ended";
  is_active: 0 | 1;
  created_at: string;
  updated_at: string;
}

// ----------------------
// Start Chat API Response
// ----------------------
export interface StartChatResponse {
  conversation: Conversation;
  chat_session: ChatSessionBasic;
  customer_name: string;
  astrologer_name: string;
  remaining_seconds: number;
  extra_minutes: number;
  popup_before_end_minutes: number;
}

// ----------------------
// Messages
// ----------------------
export interface MessageSender {
  id: number;
  name: string;
  image_url?: string | null;
}

export interface Message {
  id: number;
  conversation_id: number;
  sender_id: number;
  message: string;
  created_at: string;
  updated_at: string;
  sender: MessageSender;
}

// ----------------------
// Chat Requests
// ----------------------
export interface ChatRequestCustomer {
  id: number;
  name: string;
  image?: string | null;
  image_url?: string | null;
}

export interface ChatRequest {
  id: number;
  customer_id: number;
  astrologer_id: number;
  status: "pending" | "accepted" | "rejected" | "expired";
  conversation_id: number | null;
  accepted_at: string | null;
  rejected_at: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
  customer: ChatRequestCustomer;
}

// ----------------------
// Chat Sessions (History)
// ----------------------
export interface ChatSessionCustomer {
  id: number;
  name: string;
  image?: string | null;
  image_url?: string | null;
}

export interface ChatSession {
  id: number;
  conversation_id: number;
  customer_user_id: number;
  astrologer_user_id: number;

  price_per_minute: string;
  duration: number;
  remaining_seconds: number;

  used_seconds: number;
  purchased_minutes: number;
  used_minutes: number;
  extra_minutes_used: number;

  total_amount: string;

  started_at: string;
  ended_at: string | null;

  is_active: number;
  created_at: string;
  updated_at: string;

  status: "active" | "ended";

  customer: ChatSessionCustomer;
}

// ----------------------
// Accepted Requests
// ----------------------
export interface AcceptedRequestCustomer extends ChatRequestCustomer {
  email: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface AcceptedChatRequest extends ChatRequest {
  customer: AcceptedRequestCustomer;
}

// ----------------------
// Overview API response
// ----------------------
export interface ChatOverviewResponse {
  requests: ChatRequest[];
  recent_chats: ChatSession[];
  recent_accepted_requests: AcceptedChatRequest[];
}

// ----------------------
// Conversation List (from getConversations API)
// ----------------------
export interface ConversationListItem {
  id: number;
  other_user: {
    id: number;
    name: string;
    image_url?: string;
  };
  last_message: {
    text: string;
    time: string;
    sender_id: number;
  } | null;
  unread_count: number;
}

export interface ConversationsResponse {
  status: boolean;
  data: ConversationListItem[];
}

export interface SendChatRequestPayload {
  astrologer_id: number;
}

export interface SendChatRequestResponse {
  message: string;
  timeout_in_seconds: number;
  data: {
      id: number;
      customer_id: number;
      astrologer_id: number;
      status: string;
      expires_at: string;
  };
  status: string;
}
