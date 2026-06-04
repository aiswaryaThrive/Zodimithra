import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

interface VastuBookingBarProps {
    price: number | string;
    onBook: () => void;
    isBooking: boolean;
    hasBooked?: boolean;
}

export default function VastuBookingBar({ price, onBook, isBooking, hasBooked = false }: VastuBookingBarProps) {
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();
    return (
        <div className=" p-4 pb-4 bg-opacity-95 ">
            <button
                onClick={onBook}
                disabled={isBooking}
                className="w-full text-sm font-semibold bg-[#6A4733] hover:bg-[#5a3a29] transition-colors text-white font-medium py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#6A4733]/20 disabled:opacity-70"
            >
                {isBooking ? t('vastu.detail.booking') : (
                    <>
                        <Calendar size={18} />
                        <span>{hasBooked ? t('vastu.detail.bookAgain') : t('vastu.detail.bookSession')}{showPayments ? ` • ₹${Number(price).toLocaleString('en-IN')}` : ''}</span>
                    </>
                )}
            </button>
        </div>
    );
}
