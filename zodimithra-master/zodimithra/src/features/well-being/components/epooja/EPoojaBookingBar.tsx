import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

interface EPoojaBookingBarProps {
    price: number | string;
    onBook: () => void;
    isBooking: boolean;
    hasBooked?: boolean;
}

export default function EPoojaBookingBar({ price, onBook, isBooking, hasBooked = false }: EPoojaBookingBarProps) {
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();
    return (
        <div className=" p-4 pb-4 bg-opacity-95 ">
            <button
                onClick={onBook}
                disabled={isBooking}
                className="w-full text-sm font-semibold bg-[#6A4733] hover:bg-[#5a3a29] transition-colors text-white font-medium py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#6A4733]/20 disabled:opacity-70"
            >
                {isBooking ? t('epooja.detail.booking') : (
                    <>
                        <Calendar size={18} />
                        <span>{hasBooked ? t('epooja.detail.bookAgain') : t('epooja.detail.bookPooja')}{showPayments ? ` • ₹${Number(price).toLocaleString('en-IN')}` : ''}</span>
                    </>
                )}
            </button>
        </div>
    );
}
