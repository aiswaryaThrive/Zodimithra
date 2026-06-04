import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../../home/components/home/SearchBar";
import astrologer1 from "../../../assets/demo/astrologerimg.png";
import badgeIcon from "@/assets/home/offer.png";
import starImg from "@/assets/home/star.png";
import AIchatCard from "../components/AichatCard";
import { useGetAstrologersQuery } from "@/store/chat/api/astrologersApi";
import ChatEndModal from "@/components/common/ChatEndModal";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import { ChatRequestModal } from "@/features/chat/components/ChatRequestModal";
import { useRequestChatMutation } from "@/store/chat/api/astrologersApi";
import {
  useGetChatRequestStatusQuery,
  useStartChatMutation,
  useGetActiveConversationsQuery,
} from "@/store/chat/api/chatApi";
import { useGetWalletBalanceQuery } from "@/store/wallet/wallet-api";
import { toast } from "react-toastify";
import { StatusModal } from "@/features/home/components/home/ChatStatusModal";
import { Loader2 } from "lucide-react";
import { useGetAdminSettingsQuery } from "@/store/settings/settings-api";

interface AstrologerData {
  id: number;
  astro_id: number;
  name: string;
  image_url?: string;
  price_per_minute: string;
  rating: string;
  availability_status: "online" | "offline";
}

const categories = ["All", "Vedic", "Love", "Career"];
const AstrologersList: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [startChat] = useStartChatMutation();
  const [showChatRequestModal, setShowChatRequestModal] = useState(false);
  const [selectedAstro, setSelectedAstro] = useState<AstrologerData | null>(null);
  const [isRequestPending, setIsRequestPending] = useState(false);
  const [activeRequestId, setActiveRequestId] = useState<number | null>(null);

  const [statusModal, setStatusModal] = useState({
    open: false,
    message: "",
    type: "", // accepted | rejected | expired
  });

  const [requestChat] = useRequestChatMutation();
  const { data: onlineData, isLoading: onlineLoading } = useGetAstrologersQuery(
    {}
  );

  // Fetch user's wallet balance
  const { data: walletData } = useGetWalletBalanceQuery({});
  const { data: settingsData } = useGetAdminSettingsQuery({});

  console.log(settingsData?.data?.minimum_wallet_balance);

  // Fetch active conversations (refetch on mount to get latest data)
  const { data: activeConversations } = useGetActiveConversationsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const { data: requestStatus } = useGetChatRequestStatusQuery(
    activeRequestId!,
    {
      skip: !activeRequestId,
      pollingInterval: 3000,
    }
  );

  const handleClick = async (astroId: number) => {
    try {
      const res = await startChat(astroId).unwrap();
      const conversationId = res.conversation.id;
      navigate(`/chat/${conversationId}`);
    } catch (err: unknown) {
      const error = err as { data?: { error?: string } };
      const errorMsg =
        error?.data?.error || "Something went wrong. Please try again.";
      if (errorMsg.includes("Insufficient wallet balance")) {
        setModalMessage(errorMsg);
        setShowModal(true);
      } else {
        alert(errorMsg);
      }
    }
  };

  // Handle chat request status changes
  useEffect(() => {
    if (!requestStatus) return;

    const status = requestStatus.status || requestStatus?.data?.status;

    if (status === "accepted") {

      if (selectedAstro) {
        handleClick(selectedAstro.astro_id);
        setActiveRequestId(null);
      } else {
        toast.error("Could not start chat. Please try again.");
        setActiveRequestId(null);
      }
    }

    if (status === "rejected") {
      setStatusModal({
        open: true,
        message: `${selectedAstro?.name} rejected your chat request.`,
        type: "rejected",
      });
      setActiveRequestId(null);
    }

    if (status === "expired") {
      setStatusModal({
        open: true,
        message: "Your chat request expired.",
        type: "expired",
      });
      setActiveRequestId(null);
    }

  }, [requestStatus, selectedAstro]);

  const handleChatRequestConfirm = async () => {
    try {
      if (!selectedAstro) {
        toast.error("No astrologer selected. Please try again.");
        setShowChatRequestModal(false);
        return;
      }

      // Check wallet balance before sending request
      const userBalance = parseFloat(walletData?.balance?.toString() || "0");
      const pricePerMinute = parseFloat(selectedAstro?.price_per_minute || "0");
      const minimumWalletBalance = parseFloat(settingsData?.data?.minimum_wallet_balance?.toString() || "0");

      // Check against admin's minimum wallet balance first
      if (minimumWalletBalance > 0 && userBalance < minimumWalletBalance) {
        setModalMessage(
          `Your wallet balance is below the minimum required. You need at least ₹${minimumWalletBalance.toFixed(2)} in your wallet to chat. Your current balance is ₹${userBalance.toFixed(2)}.`
        );
        setShowModal(true);
        setShowChatRequestModal(false);
        return;
      }

      // Check if balance is sufficient for at least 1 minute with this astrologer
      const minimumRequired = pricePerMinute;
      if (userBalance < minimumRequired) {
        setModalMessage(
          `Insufficient wallet balance. You need at least ₹${minimumRequired.toFixed(2)} to chat with this astrologer. Your current balance is ₹${userBalance.toFixed(2)}.`
        );
        setShowModal(true);
        setShowChatRequestModal(false);
        return;
      }

      setIsRequestPending(true);

      const res = await requestChat({
        astrologer_id: selectedAstro.astro_id,
      }).unwrap();

      setActiveRequestId(res.data.id);
      toast.success("Chat request sent!");
      setShowChatRequestModal(false);
    } catch (err: any) {
      console.error("Chat request error:", err);

      const msg =
        err?.data?.message || err?.data?.error || err?.message || "Something went wrong";

      if (msg.includes("Insufficient wallet balance")) {
        setModalMessage(msg);
        setShowModal(true);
      } else {
        toast.error(msg);
      }
    } finally {
      setIsRequestPending(false);
    }
  };

  // New function to handle chat click with active conversation check
  const handleChatClick = (astro: AstrologerData) => {
    // Check if there's an active conversation with this astrologer
    const activeConvo = activeConversations?.find(
      (conv: any) =>
        conv.astrologer_user_id === astro.id &&
        conv.status === 'active' &&
        conv.is_active === 1 &&
        conv.ended_at === null
    );

    if (activeConvo) {
      // Navigate directly to existing conversation
      navigate(`/chat/${activeConvo.conversation_id}`);
    } else {
      // Show chat request modal
      setSelectedAstro(astro);
      setShowChatRequestModal(true);
    }
  };

  const filteredAstrologers =
    activeCategory === "All"
      ? onlineData
      : onlineData?.data.filter(() => {
        // Since we're not using specializations in this filter, we'll just return true for all
        return true;
      });

  if (onlineLoading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </div>
    );

  return (
    <div
      className="w-full h-screen overflow-y-auto pb-32"
      style={{ scrollbarWidth: "none" }}
    >
      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar />
        <AIchatCard />
      </div>

      {/* Title */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-[20px] font-albert font-normal">
          Chat with Astrologers
        </h2>
      </div>
      <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <div
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              borderRadius: "32px",
              padding: "3px 18px",
              fontSize: "14px",
              scrollbarWidth: "none",
            }}
            className={` px-3 border  font-albert transition-all  ${activeCategory === cat
              ? "bg-white/20 text-white  font-semibold "
              : "border-white/40 text-white/80 hover:bg-white/10 "
              }`}
          >
            {cat}
          </div>
        ))}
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

      <AnimatedWrapper>
        {filteredAstrologers?.data?.map(
          (astro: AstrologerData, index: number) => (
            <div
              key={index}
              className="relative p-9 mb-5 w-auto bg-white/20 backdrop-blur-md rounded-[20px] border border-white/50 flex-shrink-0  px-3 py-3"
              onClick={() => navigate("/astrologer/" + astro.astro_id)}
            >
              <div
                className="absolute top-0 right-8 w-[36px] h-[42px] bg-no-repeat bg-contain flex items-center justify-center text-[10px] font-extrabold text-center pb-2 px-1 text-red-700 justify-items-center"
                style={{
                  backgroundImage: `url(${badgeIcon})`,
                  letterSpacing: "-0.4px",
                  lineHeight: "9px",
                }}
              >
                {10}% OFF
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-24 h-24 flex-shrink-0 border-[0.5px] border-black/20 rounded-2xl overflow-hidden relative">
                  <img
                    src={astro?.image_url ?? astrologer1}
                    alt={astro?.name}
                    className="w-full h-full  object-cover"
                  />

                  {astro?.availability_status === "online" && (
                    <div className="absolute top-2 right-2 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-white text-[15px] font-semibold font-albert">
                      {astro?.name}
                    </h3>
                    <p className="text-white text-[16px] font-extrabold mt-1">
                      ₹{astro?.price_per_minute}{" "}
                      <span className="text-[12px] font-semibold">/min</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex">
                      {[
                        ...Array(
                          Math.max(0, Math.min(5, parseInt(astro?.rating) || 0))
                        ),
                      ].map((_, i) => (
                        <img
                          key={i}
                          src={starImg}
                          alt="star"
                          className="w-4 h-4 mr-1"
                        />
                      ))}
                    </div>

                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleChatClick(astro);
                      }}
                      className="w-[60px] h-[28px] bg-white text-black font-albert rounded-full flex items-center focus:outline-none   justify-center"
                      style={{
                        borderRadius: "34px",
                        padding: "1px",
                        marginRight: "8px",
                        fontSize: "12px",
                      }}
                    >
                      Chat
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </AnimatedWrapper>
      <ChatRequestModal
        isOpen={showChatRequestModal}
        onClose={() => setShowChatRequestModal(false)}
        astrologer={{
          id: selectedAstro?.astro_id,
          user_id: selectedAstro?.id,
          user: { name: selectedAstro?.name, image: selectedAstro?.image_url },
          price_per_minute: selectedAstro?.price_per_minute,
        }}
        onConfirm={handleChatRequestConfirm}
      />


    </div>
  );
};

export default AstrologersList;
