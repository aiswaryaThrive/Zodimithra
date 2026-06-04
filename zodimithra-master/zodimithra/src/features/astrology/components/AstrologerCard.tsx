import { Phone, MessageCircle, Video, Star, Languages, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import guestImg from '@/assets/common/guest.jpg';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';
import { useSendChatRequestMutation, useGetConversationsQuery } from '@/store/chat/api/chat-api';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useNativeApp } from '@/context/NativeAppContext';

interface AstrologerCardProps {
    id: number;
    name: string;
    specialties: string;
    languages: string;
    experience: number;
    orders: string;
    rating: number;
    image: string;
    callPrice: number;
    chatPrice: number;
    videoPrice: number;
    isVerified: boolean;
    isOnline: boolean;
}

export default function AstrologerCard({
    id,
    name,
    specialties,
    languages,
    experience,
    orders,
    rating,
    image,
    callPrice,
    chatPrice,
    videoPrice,
    isVerified,
    isOnline,
}: AstrologerCardProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [sendChatRequest, { isLoading: isSendingRequest }] = useSendChatRequestMutation();
    const { data: conversations } = useGetConversationsQuery();
    const { showPayments } = useNativeApp();

    const handleChatRequest = async () => {
        const existing = conversations?.find(c => c.other_user.id === id);
        if (existing) {
            navigate(`/astrology/chat/${existing.id}`);
            return;
        }

        try {
            await sendChatRequest({ astrologer_id: id }).unwrap();
            toast.success(t('astrology.messages.chatRequestSent'));
        } catch (err: any) {
            if (err.status === 409) {
                toast.error(t('astrology.messages.chatRequestPending'));
            } else {
                toast.error(err.data?.message || t('astrology.messages.chatRequestFailed'));
            }
        }
    };
    return (
        <div className="mx-5 mb-4 border border-[#e8ced1]/20 bg-[#fdfaf7] rounded-[1.5rem] p-4 shadow-sm">
            <div className="flex gap-4">
                {/* Avatar Wrapper */}
                <div className="relative w-[85px] shrink-0">
                    <div className="w-[85px] h-[85px] rounded-[1rem] overflow-hidden bg-accent-gray">
                        <img src={image ? `${MEDIA_URL}/${image}` : guestImg} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                    </div>
                    {/* Verified Badge */}
                    {isVerified && (
                        <div className="absolute -top-1.5 -right-1.5 w-[22px] h-[22px] bg-[#2de2a5] rounded-full flex items-center justify-center border-2 border-[#fdfaf7] z-10">
                            <Check size={12} strokeWidth={3} className="text-black" />
                        </div>
                    )}
                    {/* Online Dot */}
                    {isOnline && (
                        <div className="absolute -bottom-1 -right-0.5 w-[14px] h-[14px] bg-[#2de2a5] rounded-full border-[2px] border-[#312c2a] z-10"></div>
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 py-0.5">
                    <div className="flex items-start justify-between">
                        <h3 className="text-[17px] font-bold text-text-primary leading-tight">{name}</h3>
                        <div className="flex items-center gap-1 bg-[#d09968] text-text-light px-2.5 py-[3px] rounded-full shrink-0">
                            <Star size={11} fill="white" className="text-text-light" />
                            <span className="text-xs font-semibold">{rating}</span>
                        </div>
                    </div>

                    <p className="text-[13px] text-[#766c66] mt-1.5 font-medium">{specialties}</p>

                    <div className="flex items-center gap-1.5 mt-1.5">
                        <Languages size={15} className="text-[#8e847d] shrink-0" />
                        <span className="text-[13px] text-[#766c66] font-medium">{languages}</span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="text-[13px] text-[#766c66] font-medium">
                            {t('astrology.card.experience', { years: experience })} &nbsp;&nbsp; {parseInt(orders) > 0 ? t('astrology.card.calls', { count: orders }) : t('astrology.card.noCalls')}
                        </span>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2.5 mt-4">
                <button
                    onClick={handleChatRequest}
                    disabled={isSendingRequest}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#6B1C10]/80 text-text-light rounded-[1rem] py-2.5 text-xs font-medium hover:bg-[#a19087] transition-colors disabled:opacity-50"
                >
                    {isSendingRequest ? (
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <>
                            <MessageCircle size={14} />
                            {showPayments ? `₹${chatPrice}${t('astrology.card.perMin')}` : t('astrology.card.chat', 'Chat')}
                        </>
                    )}
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-text-primary text-text-light rounded-[1rem] py-2.5 text-xs font-medium hover:bg-[#725a4c] transition-colors">
                    <Phone size={14} />
                    {showPayments ? `₹${callPrice}${t('astrology.card.perMin')}` : t('astrology.card.call', 'Call')}
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-bg-foreground  text-text-light rounded-[1rem] py-2.5 text-xs font-medium hover:bg-[#34251d] transition-colors">
                    <Video size={14} />
                    {showPayments ? `₹${videoPrice}${t('astrology.card.perMin')}` : t('astrology.card.video', 'Video')}
                </button>
            </div>
        </div>
    );
}
