import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import { useGetPoojaDetailsQuery, useBookPoojaMutation } from '@/store/epooja/api/epooja-api';
import { useGetVastuDetailsQuery, useBookVastuMutation } from '@/store/vastu/api/vastu-api';
import { useGetWalletBalanceQuery } from '@/store/epooja/api/epooja-api';
import { ChevronLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { format, parseISO } from 'date-fns';
import SlotSelectionView from '../components/booking/SlotSelectionView';
import BookingConfirmationModal from '../components/booking/BookingConfirmationModal';
import ServiceCard from '../components/booking/ServiceCard';
import { GlobalLoader } from '@/components/common/GlobalLoader';

export default function BookingSlotPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { type, id } = useParams<{ type: 'pooja' | 'vastu' | 'healing' | 'numerology', id: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    const [selectedSlot, setSelectedSlot] = useState<any>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    const numerologyService = location.state?.service ?? null;

    const { data: poojaData, isLoading: poojaLoading } = useGetPoojaDetailsQuery(Number(id), { skip: type !== 'pooja' || !id });
    const { data: vastuData, isLoading: vastuLoading } = useGetVastuDetailsQuery(Number(id), { skip: type !== 'vastu' || !id });
    const { data: walletData } = useGetWalletBalanceQuery(undefined, { refetchOnMountOrArgChange: true });

    const [bookPooja, { isLoading: isBookingPooja }] = useBookPoojaMutation();
    const [bookVastu, { isLoading: isBookingVastu }] = useBookVastuMutation();

    const isBooking = isBookingPooja || isBookingVastu;
    const isDetailType = type === 'healing' || type === 'numerology';

    const service = type === 'pooja' ? poojaData : type === 'vastu' ? vastuData : null;
    const isLoading = poojaLoading || vastuLoading;

    if (!isDetailType && isLoading) return <GlobalLoader />;
    if (!isDetailType && !service) return <div className="p-8 text-center bg-[#F8F4EC]">Service not found.</div>;

    const handleContinue = () => {
        if (!selectedSlot) {
            toast.error('Please select a time slot first.');
            return;
        }

        if (isDetailType) {
            navigate(`/well-being/book-detail/${type}/${id}`, {
                state: { selectedSlot, service: numerologyService }
            });
            return;
        }

        const balance = walletData?.balanceInt ?? walletData?.balance ?? 0;
        if (showPayments && Number(balance) < Number(service!.price)) {
            toast.error(`Insufficient wallet balance. You need ₹${Number(service!.price).toLocaleString('en-IN')} but have ₹${Number(balance).toLocaleString('en-IN')}.`);
            navigate("/wallet/add-money")
            return;
        }

        setIsConfirmModalOpen(true);
    };

    const processBooking = async () => {
        try {
            const payload = { service_slot_id: selectedSlot.id, status: 'confirmed' };

            if (type === 'pooja') {
                await bookPooja({ id: service!.id, data: payload }).unwrap();
            } else {
                await bookVastu({ id: service!.id, data: payload }).unwrap();
            }

            toast.success(`${type === 'pooja' ? 'Pooja' : 'Vastu'} booked successfully!`);
            setIsConfirmModalOpen(false);
            navigate("/orders")
        } catch (err: any) {
            toast.error(err?.data?.message || 'Booking failed. Please try again.');
        }
    };

    const pageTitle = type === 'pooja' ? 'E-Pooja' : type === 'vastu' ? 'Vastu' : type === 'numerology' ? 'Numerology' : 'Healing';

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary pb-32" style={{ paddingTop: isNativeApp ? statusBarHeight + 50 : 70 }}>
            <div className="fixed w-full top-0 bg-[#2A0B07] z-50 pb-2" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                <div className="flex  items-center justify-between pr-4">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate(-1)}
                            className="p-2 rounded-full hover:bg-black/5 transition-colors"
                        >
                            <ChevronLeft size={30} className="text-[#BDB09F]" />
                        </button>
                        <p className="text-md font-semibold text-[#FFC227]">Book {pageTitle}</p>
                    </div>
                    {isDetailType && (
                        <span className="text-[13px] font-semibold text-[#956D50]">Step 1/2</span>
                    )}
                </div>
                {isDetailType && (
                    <div className="flex gap-1.5 mt-2 px-4">
                        <div className="h-[3px] flex-1 rounded-full bg-[#E1D8D0]" />
                        <div className="h-[3px] flex-1 rounded-full bg-[#683F27]" />
                    </div>
                )}
            </div>

            <div className="p-6 pt-5">
                {type === 'numerology' && numerologyService && (
                    <ServiceCard
                        name={numerologyService.name}
                        price={numerologyService.price}
                        image={numerologyService.image}
                    />
                )}

                <SlotSelectionView
                    serviceType={type as 'pooja' | 'vastu' | 'healing' | 'numerology'}
                    serviceId={type !== 'healing' ? Number(id) : undefined}
                    creatorId={type === 'healing' ? Number(id) : undefined}
                    onSelectSlot={setSelectedSlot}
                    selectedSlotId={selectedSlot?.id}
                />

                <div className="mt-8">
                    <button
                        disabled={!selectedSlot || isBooking}
                        onClick={handleContinue}
                        className={`w-full py-3 rounded-xl font-bold text-lg transition-all active:scale-95 ${selectedSlot
                            ? 'bg-[#2A0B07] text-white shadow-lg shadow-[#2A0B07]/20'
                            : 'bg-[#2A0B07]/50 text-white/70 cursor-not-allowed shadow-none'
                            }`}
                    >
                        {isBooking ? 'Processing...' : 'Continue'}
                    </button>
                </div>
            </div>

            {!isDetailType && service && (
                <BookingConfirmationModal
                    isOpen={isConfirmModalOpen}
                    onClose={() => setIsConfirmModalOpen(false)}
                    onConfirm={processBooking}
                    serviceName={service.name}
                    date={selectedSlot?.date && format(parseISO(selectedSlot.date), 'EEE, dd MMM yyyy')}
                    startTime={selectedSlot?.start_time && format(parseISO(`2000-01-01T${selectedSlot.start_time}`), 'hh:mm a')}
                    price={Number(service.price)}
                    walletBalance={Number(walletData?.balanceInt ?? walletData?.balance ?? 0)}
                    isLoading={isBooking}
                />
            )}
        </div>
    );
}
