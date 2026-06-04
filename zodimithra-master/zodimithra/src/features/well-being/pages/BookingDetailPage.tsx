import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Calendar, User, Phone } from 'lucide-react';
import { toast } from 'react-toastify';
import { format, parseISO } from 'date-fns';
import BookingConfirmationModal from '../components/booking/BookingConfirmationModal';
import ServiceCard from '../components/booking/ServiceCard';
import { useGetHealersQuery, useBookHealingSessionMutation } from '@/store/well-being/api/well-being-api';
import { useBookNumerologyMutation } from '@/store/numerology/api/numerology-api';
import { useGetWalletBalanceQuery } from '@/store/epooja/api/epooja-api';
import { useNativeApp } from '@/context/NativeAppContext';
import { GlobalLoader } from '@/components/common/GlobalLoader';

export default function BookingDetailPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { type, id } = useParams<{ type: 'healing' | 'numerology', id: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    const isNumerology = type === 'numerology';
    const selectedSlot = location.state?.selectedSlot ?? null;
    const numerologyService = location.state?.service ?? null;

    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [specialWish, setSpecialWish] = useState('');
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    const { data: healers, isLoading: isHealersLoading } = useGetHealersQuery({}, { skip: isNumerology });
    const { data: walletData } = useGetWalletBalanceQuery(undefined, { refetchOnMountOrArgChange: true });

    const [bookSession, { isLoading: isBookingHealing }] = useBookHealingSessionMutation();
    const [bookNumerology, { isLoading: isBookingNumerology }] = useBookNumerologyMutation();

    const isBooking = isBookingHealing || isBookingNumerology;

    const healer = useMemo(() => {
        if (isNumerology) return null;
        return healers?.find(h => h.id === Number(id));
    }, [healers, id, isNumerology]);

    const service = isNumerology ? numerologyService : (healer?.services?.[0] ?? null);

    if (!isNumerology && isHealersLoading) return <GlobalLoader />;
    if (!isNumerology && !healer) return <div className="p-8 text-center bg-[#F8F4EC]">Healer not found.</div>;
    if (isNumerology && !numerologyService) return <div className="p-8 text-center bg-[#F8F4EC]">Service not found.</div>;
    if (!selectedSlot) return <div className="p-8 text-center bg-[#F8F4EC]">No slot selected.</div>;

    const price = isNumerology ? Number(service?.price ?? 0) : Number(healer?.session_price ?? 0);

    const handleConfirmBooking = () => {
        if (!fullName || !phoneNumber) {
            toast.error('Please fill in all required fields.');
            return;
        }

        const balance = walletData?.balanceInt ?? walletData?.balance ?? 0;
        if (showPayments && Number(balance) < price) {
            toast.error(`Insufficient wallet balance. You need ₹${price.toLocaleString('en-IN')} but have ₹${Number(balance).toLocaleString('en-IN')}.`);
            navigate("/wallet/add-money")
            return;
        }

        setIsConfirmModalOpen(true);
    };

    const processBooking = async () => {
        try {
            if (isNumerology) {
                await bookNumerology({
                    id: service.id,
                    data: {
                        service_slot_id: selectedSlot.id,
                        full_name: fullName,
                        phone_number: phoneNumber,
                        special_wish: specialWish,
                        status: 'confirmed'
                    }
                }).unwrap();
                toast.success('Numerology session booked successfully!');
            } else {
                await bookSession({
                    healer_id: healer!.id,
                    service_slot_id: selectedSlot.id,
                    full_name: fullName,
                    phone_number: phoneNumber,
                    special_wish: specialWish,
                    status: 'confirmed'
                } as any).unwrap();
                toast.success('Healing session booked successfully!');

            }

            setIsConfirmModalOpen(false);
            navigate("/orders")
        } catch (err: any) {
            toast.error(err?.data?.message || 'Booking failed. Please try again.');
        }
    };

    const pageTitle = isNumerology ? 'Numerology' : 'Consultation';

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary pb-32" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 100 }}>
            <div className="w-full fixed top-0 bg-[#2A0B07] z-50 pb-2" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
                <div className="flex items-center justify-between px-4 pr-4">
                    <div className="flex items-center">
                        <button
                            onClick={() => navigate(-1)}
                            className=" rounded-full hover:bg-black/5 transition-colors"
                        >
                            <ChevronLeft size={30} className="text-[#A08875]" />
                        </button>
                        <p className="text-md font-bold text-[#FFC227]">Book {pageTitle}</p>
                    </div>
                    <span className="text-[13px] font-semibold text-[#956D50]">Step 2/2</span>
                </div>
                <div className="flex gap-1.5 mt-2 px-4">
                    <div className="h-[3px] flex-1 rounded-full bg-[#E1D8D0]" />
                    <div className="h-[3px] flex-1 rounded-full bg-[#E1D8D0]" />
                </div>
            </div>

            <div className="px-6 pt-2">
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    {isNumerology && service && (
                        <ServiceCard
                            name={service.name}
                            price={service.price}
                            image={service.image}
                        />
                    )}

                    <div className="bg-[#4A7D5B]/15 flex items-center justify-between px-4 py-4 rounded-[12px] ">
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#3C2A1E]">
                            <Calendar className="w-4 h-4 text-[#4A7D5B]" strokeWidth={2.5} />
                            {selectedSlot?.date && format(parseISO(selectedSlot.date), 'EEE, dd MMM')} {selectedSlot?.start_time && format(parseISO(`2000-01-01T${selectedSlot.start_time}`), 'hh:mm a')}
                        </div>
                        <button onClick={() => navigate(-1)} className="text-[12px] font-bold text-[#593922]">Change</button>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[13px] font-serif font-bold text-[#3C2A1E] flex items-center gap-2">
                                <User size={15} className="text-[#956D50]" />
                                Full Name *
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your Full Name"
                                className="w-full bg-white border border-[#E9E4DC] rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-[#683F27] outline-none transition-all"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[13px] font-serif font-bold text-[#3C2A1E] flex items-center gap-2">
                                <Phone size={15} className="text-[#956D50]" />
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                placeholder="eg: +91 9874 56 3210"
                                className="w-full bg-white border border-[#E9E4DC] rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-[#683F27] outline-none transition-all"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[13px] font-serif font-bold text-[#3C2A1E]">
                                Special Wish / Sankalp (Optional)
                            </label>
                            <div className='mt-1'>
                                <textarea
                                    placeholder="Share your intention for this session..."
                                    rows={4}
                                    className="w-full bg-white border border-[#E9E4DC] rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-[#683F27] outline-none transition-all resize-none"
                                    value={specialWish}
                                    onChange={(e) => setSpecialWish(e.target.value)}
                                />
                            </div>

                        </div>
                    </div>

                    {showPayments && (
                        <div className="bg-white rounded-2xl p-5 ">
                            <p className="text-xs font-bold text-[#956D50]  mb-4 uppercase">
                                Order Summary
                            </p>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-[13px]">
                                    <span className="text-[#8C7A6B]">Service</span>
                                    <span className="text-[#3C2A1E] font-medium">{service?.name}</span>
                                </div>
                                <div className="flex justify-between items-center text-[13px]">
                                    <span className="text-[#8C7A6B]">Base Price</span>
                                    <span className="text-[#3C2A1E] font-medium">₹{price.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between items-center text-[13px]">
                                    <span className="text-[#8C7A6B]">Delivery Charge</span>
                                    <span className="text-green-600 font-bold">FREE</span>
                                </div>
                                <div className="h-px bg-zinc-100 my-2" />
                                <div className="flex justify-between items-center">
                                    <span className="text-[13px] font-bold text-text-primary">Total</span>
                                    <span className="text-[13px] font-extrabold text-[#683F27]">
                                        ₹{price.toLocaleString('en-IN')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pb-8 pt-4">
                        <button
                            onClick={handleConfirmBooking}
                            disabled={isBooking}
                            className="w-full bg-[#2A0B07] text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 shadow-lg shadow-[#683F27]/20 active:scale-95 transition-all text-[15px]"
                        >
                            {isBooking ? (
                                'Processing Booking...'
                            ) : (
                                <>
                                    <div className="border-[1.5px] border-white/80 rounded-full p-[1px]">
                                        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    Confirm Booking
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <BookingConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={processBooking}
                serviceName={service?.name ?? ''}
                healerName={isNumerology ? undefined : healer?.name}
                date={selectedSlot?.date && format(parseISO(selectedSlot.date), 'EEE, dd MMM yyyy')}
                startTime={selectedSlot?.start_time && format(parseISO(`2000-01-01T${selectedSlot.start_time}`), 'hh:mm a')}
                price={price}
                walletBalance={Number(walletData?.balanceInt ?? walletData?.balance ?? 0)}
                isLoading={isBooking}
            />
        </div>
    );
}
