import { useNavigate } from "react-router-dom";
import ChatEndModal from "@/components/common/ChatEndModal";
import { useState, useEffect } from "react";
import { ChatRequestModal } from "@/features/chat/components/ChatRequestModal";
import type { Astrologer } from "@/types/home/astrologer";
import { useRequestChatMutation } from "@/store/chat/api/astrologersApi";
import { toast } from "react-toastify";
import { useGetChatRequestStatusQuery, useStartChatMutation } from "@/store/chat/api/chatApi";
import { StatusModal } from "./ChatStatusModal";



interface AstrologerData {
  id: number;
  astro_id: number;
  name: string;
  image_url?: string;
  price_per_minute: string;
  specializations?: string[];
}

const AstrologerCard = ({ astro }: { astro: AstrologerData }) => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const [showChatRequestModal, setShowChatRequestModal] = useState(false);
  const [requestChat] = useRequestChatMutation();
  const [isRequestPending, setIsRequestPending] = useState(false);

  const [activeRequestId, setActiveRequestId] = useState<number | null>(null);

  const { data: requestStatus } = useGetChatRequestStatusQuery(
    activeRequestId!,
    {
      skip: !activeRequestId,
      pollingInterval: 3000,
    }
  );

  const [startChat] = useStartChatMutation();

  const [statusModal, setStatusModal] = useState({
    open: false,
    message: "",
    type: "", 
  });


  useEffect(() => {
    if (!requestStatus) return;

    const status = requestStatus.status;

    if (status === "accepted") {
      navigate(`/chat/${requestStatus?.conversation?.id}`);
      // setStatusModal({
      //   open: true,
      //   message: `${astro.name} accepted your chat request.`,
      //   type: "accepted",
      // });
    }

    if (status === "rejected") {
      setStatusModal({
        open: true,
        message: `${astro.name} rejected your chat request.`,
        type: "rejected",
      });
    }

    if (status === "expired") {
      setStatusModal({
        open: true,
        message: "Your chat request expired.",
        type: "expired",
      });
    }
  }, [requestStatus]);

  const handleCardClick = () => {
    if (showChatRequestModal || showModal) return;
    navigate(`/astrologer/${astro?.astro_id}`);
  };



  const handleChatClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRequestPending) return;
    setShowChatRequestModal(true);
  };

  const handleChatRequestConfirm = async () => {
    try {
      setIsRequestPending(true);
      const response = await requestChat({ astrologer_id: astro?.astro_id }).unwrap();

      setActiveRequestId(response?.data?.id); 
      toast.success("Requested successfully!");
      setShowChatRequestModal(false);
    } catch (err) {
      let errorMsg = "Something went wrong";
      if (typeof err === "object" && err !== null) {
        const errorObj = err as { data?: { message?: string; error?: string } };
        errorMsg = errorObj?.data?.message || errorObj?.data?.error || errorMsg;
      }

      if (errorMsg.includes("Insufficient wallet balance")) {
        setModalMessage(errorMsg);
        setShowModal(true);
      } else {
        toast.error(errorMsg);
      }
    } finally {
      setIsRequestPending(false);
    }
  };

  const astrologerForModal: Astrologer = {
    id: astro.id,
    user_id: astro.id,
    bio: null,
    gender: null,
    experience: null,
    verified: 0,
    rating: "0",
    commission_rate: "0",
    availability_status: "online",
    total_sessions: 0,
    price_per_minute: astro.price_per_minute,
    created_at: "",
    updated_at: "",
    user: {
      id: astro.id,
      name: astro.name,
      email: null,
      phone: "",
      image: astro.image_url || null,
      email_verified_at: null,
      created_at: "",
      updated_at: "",
    },
    specializations: [],
  };

  return (
    <div
      className="bg-white/20 border border-white/20 rounded-[30px] p-4 mb-4 flex flex-col items-center w-[180px] flex-shrink-0"
      onClick={handleCardClick}
      style={{
        pointerEvents: showChatRequestModal || showModal ? "none" : "auto",
      }}
    >
      {/* Profile Image */}
      <div className="w-[100px] h-[100px] rounded-full overflow-hidden mb-3 border-[1px] border-black/20">
        <img
          src={astro?.image_url ?? "/public/user.png"}
          alt={astro?.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <h3 className="text-white font-medium font-albert text-[18px]">
        {astro?.name}
      </h3>

      {/* Specializations */}
      <p className="text-white text-[12px] h-[15px] w-[120px] truncate text-center mb-4">
        {astro?.specializations?.join(",")}
      </p>

      {/* Chat button */}
      <div
        className={`w-full flex items-center justify-center text-black font-albert font-medium text-[14px] px-16 rounded-full ${
          isRequestPending
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-white hover:bg-gray-100 cursor-pointer"
        }`}
        style={{ fontSize: "14px", borderRadius: "32px", padding: "10px" }}
        onClick={handleChatClick}
      >
        {isRequestPending ? "Request Sent..." : "Chat"}
      </div>

      <ChatEndModal
        show={showModal}
        message={modalMessage || undefined}
        onRecharge={() => {
          setShowModal(false);
          navigate("/wallet");
        }}
        onClose={() => setShowModal(false)}
      />

      <ChatRequestModal
        isOpen={showChatRequestModal}
        onClose={() => setShowChatRequestModal(false)}
        astrologer={astrologerForModal}
        onConfirm={handleChatRequestConfirm}
      />

      {/* <StatusModal
        open={statusModal.open}
        message={statusModal.message}
        onClose={() =>
          setStatusModal({ open: false, message: "", type: "" })
        }
        onGoToChat={
      statusModal.type === "accepted"
      ? async (e: React.MouseEvent) => {
        e.stopPropagation();

        try {
          const res = await startChat(astro.id).unwrap();
          const conversationId = res.conversation.id;

          navigate(`/chat/${conversationId}`);
        } catch (error) {
          console.error("Failed to start chat:", error);
          toast.error("Unable to start chat.");
        }
      }
    : null
}
      /> */}
    </div>
  );
};

export default AstrologerCard;
