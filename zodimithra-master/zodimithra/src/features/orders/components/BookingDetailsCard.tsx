import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import type { BookingDetails } from '../types/order-types';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

interface BookingDetailsCardProps {
  details: BookingDetails;
}

const iconBg = {
  background: 'linear-gradient(135deg, rgba(138,99,21,0.15) 0%, rgba(239,206,128,0.25) 100%)',
  border: '0.8px solid rgba(138,99,21,0.1)',
};

const amountIconBg = {
  background: 'linear-gradient(135deg, rgba(45,108,80,0.1) 0%, #e7f3ed 100%)',
  border: '0.8px solid rgba(45,108,80,0.15)',
};

const dividerStyle = {
  background: 'linear-gradient(90deg, #d2c9bc 0%, #d2c9bc 50%, rgba(210,201,188,0) 100%)',
};

export default function BookingDetailsCard({ details }: BookingDetailsCardProps) {
  const [isOpen, setIsOpen] = useState(true);
  const { t } = useTranslation();
  const { showPayments } = useNativeApp();

  return (
    <div className="bg-[#faf8f5] rounded-2xl" style={{ border: '0.8px solid #d2c9bc' }}>
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-4 rounded-full bg-[#8a6315]" />
          <span className="font-sans font-bold text-[12px] text-[#1a1714]">{t('orders.details.bookingDetails')}</span>
        </div>
        {isOpen
          ? <ChevronUp size={16} className="text-[#6b6157]" />
          : <ChevronDown size={16} className="text-[#6b6157]" />
        }
      </button>

      {isOpen && (
        <div className="px-4 pb-4 space-y-0">
          {/* Devotee */}
          <div className="flex items-start gap-3 pb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-3" style={iconBg}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="6" r="3" stroke="#8a6315" strokeWidth="1.2" />
                <path d="M3 15c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="#8a6315" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="pt-3">
              <p className="font-sans font-medium text-[10px] text-[#6b6157] tracking-[0.5px] uppercase mb-1">{t('orders.details.devotee')}</p>
              <p className="font-sans font-medium text-[13px] text-[#1a1714] leading-5">{details.devotee}</p>
              {details.nakshatra && <p className="font-sans font-normal text-[11px] text-[#6b6157]">{details.nakshatra}</p>}
            </div>
          </div>

          <div className="h-px" style={dividerStyle} />

          {/* Booking date */}
          <div className="flex items-start gap-3 py-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={iconBg}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="3.5" width="14" height="12" rx="2" stroke="#8a6315" strokeWidth="1.2" />
                <path d="M5.5 2v3M12.5 2v3" stroke="#8a6315" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M2 8h14" stroke="#8a6315" strokeWidth="1.2" />
              </svg>
            </div>
            <div>
              <p className="font-sans font-medium text-[10px] text-[#6b6157] tracking-[0.5px] uppercase mb-1">{t('orders.details.bookingDate')}</p>
              <p className="font-sans font-medium text-[13px] text-[#1a1714] leading-5">{details.bookingDate}</p>
              <p className="font-sans font-normal text-[11px] text-[#6b6157]">{t('orders.details.orderNumber', { id: details.orderId })}</p>
            </div>
          </div>

          {showPayments && (
            <>
              <div className="h-px" style={dividerStyle} />

              {/* Amount paid */}
              <div className="flex items-start gap-3 pt-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={amountIconBg}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="7" stroke="#2d6c50" strokeWidth="1.2" />
                    <path d="M6.5 9.5L8 11l3.5-4" stroke="#2d6c50" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans font-medium text-[10px] text-[#6b6157] tracking-[0.5px] uppercase mb-1">{t('orders.details.amountPaid')}</p>
                  <p className="font-sans font-bold text-[13px] text-[#2d6c50] leading-5">₹{details.amountPaid}</p>
                  <p className="font-sans font-normal text-[11px]">
                    <span className="text-[#6b6157]">{details.paymentMethod} · </span>
                    <span className="text-[#2d6c50]">{details.paymentStatus}</span>
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
