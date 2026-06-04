// Astrologer related types

export interface Specialization {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  created_at: string | null;
  updated_at: string | null;
  pivot: {
    astrologer_id: number;
    specialization_id: number;
  };
}

export interface AstrologerUser {
  id: number;
  name: string;
  email: string | null;
  phone: string;
  image: string | null;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Astrologer {
  id: number;
  user_id: number;
  bio: string | null;
  gender: string | null;
  experience: string | null;
  verified: number;
  rating: string;
  commission_rate: string;
  availability_status: "online" | "offline";
  total_sessions: number;
  price_per_minute: string;
  created_at: string;
  updated_at: string;
  user: AstrologerUser;
  specializations: Specialization[];
}

export interface Session {
  id: string;
  clientName: string;
  clientInitials: string;
  type: string;
  duration: string;
  date: string;
  time: string;
}

export interface Chat {
  id: string;
  clientName: string;
  clientInitials: string;
  lastMessage: string;
  timestamp: string;
  isRequest: boolean;
  status?: 'accepted' | 'declined' | 'pending';
}

export interface AstrologerState {
  isAvailable: boolean;
  sessions: Session[];
  chats: Chat[];
}