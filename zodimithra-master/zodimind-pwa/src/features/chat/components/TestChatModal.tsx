import { useState } from "react";
import { ChatRequestModal } from "./ChatRequestModal";

// Test component to verify the modal works
export function TestChatModal() {
  const [isOpen, setIsOpen] = useState(false);

  // Mock astrologer data for testing
  const mockAstrologer = {
    id: 1,
    user_id: 1,
    bio: "Specialized in tarot reading",
    gender: "male",
    experience: "5",
    verified: 1,
    rating: "4.5",
    commission_rate: "10",
    availability_status: "online" as const,
    total_sessions: 100,
    price_per_minute: "5.00",
    created_at: "2023-01-01",
    updated_at: "2023-01-01",
    user: {
      id: 1,
      name: "John Doe",
      email: null,
      phone: "+1234567890",
      image: null,
      email_verified_at: null,
      created_at: "2023-01-01",
      updated_at: "2023-01-01"
    },
    specializations: []
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Test Chat Modal</h1>
      <div
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Open Chat Modal
      </div>

      <ChatRequestModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        astrologer={mockAstrologer}
        onConfirm={() => {
          console.log("Chat requested!");
          alert("Chat request sent!");
        }}
      />
    </div>
  );
}