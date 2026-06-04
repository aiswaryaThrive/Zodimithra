import { useTranslation } from 'react-i18next';

interface OrderDetailBannerProps {
  date: string;
  isToday?: boolean;
  videoDelivery: string;
}

export default function OrderDetailBanner({ date, isToday, videoDelivery }: OrderDetailBannerProps) {
  const { t } = useTranslation();

  return (
    <div
      className="relative rounded-2xl overflow-hidden px-5 pt-5 pb-5"
      style={{
        background: 'linear-gradient(156deg, #194330 0%, #2d6c50 50%, #295647 100%)',
      }}
    >
      {/* Decorative circles */}
      <div className="absolute w-28 h-28 rounded-full bg-white/[0.06] right-[22px] top-[-40px]" />
      <div className="absolute w-20 h-20 rounded-full bg-white/[0.03] left-[4px] bottom-[8px]" />

      <p className="font-sans font-medium text-[10px] text-white/50 tracking-[1.2px] uppercase mb-1.5">
        {t('orders.details.yourPoojaIsOn')}
      </p>
      <p className="font-serif text-[28px] leading-9 text-white mb-1">
        {date}{isToday && t('orders.details.todaySuffix')}
      </p>
      <p className="font-sans font-normal text-[12px] text-white/60 mb-4">{videoDelivery}</p>

      {/* Confirmed row */}
      <div className="flex items-center gap-3 bg-white/[0.12] border border-white/10 rounded-xl px-4 py-2.5">
        <div className="w-5 h-5 rounded-full bg-[rgba(45,108,80,0.4)] flex items-center justify-center flex-shrink-0">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-sans font-normal text-[12px] text-white/90">
          {t('orders.details.bookingConfirmed')}
        </span>
      </div>
    </div>
  );
}
